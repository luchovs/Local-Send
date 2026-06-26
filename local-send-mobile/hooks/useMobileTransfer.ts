import { useState, useEffect } from 'react'
import { Alert } from 'react-native'
import NetInfo from '@react-native-community/netinfo'
import * as DocumentPicker from 'expo-document-picker'
import * as FileSystemLegacy from 'expo-file-system/legacy'

export interface DiscoveredDevice {
  alias: string
  ip: string
  deviceType: string
}

export interface SelectedFile {
  name: string
  size: number
  uri: string
}

export interface IncomingFile {
  name: string
  size: number
  ip: string
}

export function useMobileTransfer() {
  const [isWifi, setIsWifi] = useState<boolean | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [devices, setDevices] = useState<DiscoveredDevice[]>([])
  const [baseIp, setBaseIp] = useState<string>('')
  
  const [selectedFile, setSelectedFile] = useState<SelectedFile | null>(null)
  const [sending, setSending] = useState<boolean>(false)
  const [sendProgress, setSendProgress] = useState<number>(0)

  const [incomingFile, setIncomingFile] = useState<IncomingFile | null>(null)
  const [receiving, setReceiving] = useState(false)
  const [receiveProgress, setReceiveProgress] = useState(0)

  const [alias, setAlias] = useState('Mi Celular')
  const [showAliasModal, setShowAliasModal] = useState(false)
  const [aliasInput, setAliasInput] = useState('Mi Celular')

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const isConnectedToWifi = state.isConnected && state.type === 'wifi'
      setIsWifi(isConnectedToWifi)
      if (isConnectedToWifi && state.details && 'ipAddress' in state.details) {
        const ip = state.details.ipAddress as string
        const segments = ip.split('.')
        segments.pop()
        setBaseIp(segments.join('.') + '.')
      }
    })
    return () => unsubscribe()
  }, [])

  useEffect(() => {
    if (devices.length === 0) return
    const interval = setInterval(async () => {
      if (receiving || incomingFile) return
      for (const device of devices) {
        try {
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 1500)
          const res = await fetch(`http://${device.ip}:53319/pending`, { signal: controller.signal })
          clearTimeout(timeoutId)
          const data = await res.json()
          if (data.fileName) {
            setIncomingFile({ name: data.fileName, size: data.fileSize, ip: device.ip })
            break
          }
        } catch (_) {}
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [devices, receiving, incomingFile])

  const pingDevice = (targetIp: string) => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 600)
    return fetch(`http://${targetIp}:53319/ping?alias=${encodeURIComponent(alias)}`, {
      method: 'GET',
      signal: controller.signal
    })
      .then((res) => res.json())
      .then((data) => {
        clearTimeout(timeoutId)
        if (data.type === 'BEACON_RESPONSE') {
          setDevices((prev) => {
            if (prev.some((d) => d.ip === targetIp)) return prev
            return [...prev, { alias: data.alias, ip: targetIp, deviceType: data.deviceType }]
          })
        }
      })
      .catch(() => clearTimeout(timeoutId))
  }

  const scanNetwork = async () => {
    if (!baseIp) return
    setLoading(true)
    setDevices([])
    const promises = []
    if (baseIp.startsWith('10.')) {
      const subredesColegio = [2, 5]
      for (const subred of subredesColegio) {
        for (let i = 1; i <= 254; i++) {
          promises.push(pingDevice(`${baseIp}${subred}.${i}`))
        }
      }
    } else {
      for (let i = 1; i <= 254; i++) {
        promises.push(pingDevice(`${baseIp}${i}`))
      }
    }
    await Promise.all(promises)
    setLoading(false)
  }

  const pickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*', copyToCacheDirectory: true })
      if (!result.canceled && result.assets && result.assets[0]) {
        const asset = result.assets[0]
        setSelectedFile({ name: asset.name, size: asset.size || 0, uri: asset.uri })
      }
    } catch (err) {
      console.error('Error al seleccionar archivo:', err)
    }
  }

  const sendFileToDevice = async (targetIp: string) => {
    if (!selectedFile) return
    setSending(true)
    setSendProgress(0)
    try {
      const metaResponse = await fetch(`http://${targetIp}:53319/meta`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: selectedFile.name, size: selectedFile.size, senderAlias: alias })
      })
      const metaData = await metaResponse.json()
      if (metaData.status !== 'ACCEPTED') {
        Alert.alert('Rechazado', 'La PC rechazó el envío.')
        setSending(false)
        return
      }
      const xhr = new XMLHttpRequest()
      xhr.open('POST', `http://${targetIp}:53319/meta`)
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) setSendProgress(Math.round((event.loaded / event.total) * 100))
      })
      xhr.onload = () => { setSending(false); setSelectedFile(null); Alert.alert('Éxito', '¡Archivo enviado con éxito!') }
      xhr.onerror = () => { setSending(false); Alert.alert('Error', 'Error de red.') }
      const formData = new FormData()
      formData.append('file', { uri: selectedFile.uri, name: selectedFile.name, type: 'application/octet-stream' } as any)
      xhr.send(formData)
    } catch (error) {
      setSending(false)
      Alert.alert('Error', 'Error de conexión con la PC.')
    }
  }

  const downloadFile = async () => {
    if (!incomingFile) return
    setReceiving(true)
    setReceiveProgress(0)
    try {
      const res = await fetch(`http://${incomingFile.ip}:53319/send`)
      if (!res.ok) throw new Error('Error en la descarga')
      const blob = await res.blob()
      setReceiveProgress(50)
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve((reader.result as string).split(',')[1])
        reader.onerror = reject
        reader.readAsDataURL(blob)
      })
      setReceiveProgress(80)
      const permissions = await FileSystemLegacy.StorageAccessFramework.requestDirectoryPermissionsAsync()
      if (permissions.granted) {
        const mimeType = incomingFile.name.match(/\.(jpg|jpeg)$/i) ? 'image/jpeg'
          : incomingFile.name.endsWith('.png') ? 'image/png'
          : incomingFile.name.endsWith('.pdf') ? 'application/pdf'
          : 'application/octet-stream'
        const newUri = await FileSystemLegacy.StorageAccessFramework.createFileAsync(
          permissions.directoryUri, incomingFile.name, mimeType
        )
        await FileSystemLegacy.StorageAccessFramework.writeAsStringAsync(newUri, base64, { encoding: 'base64' as any })
        setReceiveProgress(100)
        Alert.alert('✅ Guardado', `"${incomingFile.name}" guardado correctamente.`)
      } else {
        Alert.alert('Permiso denegado', 'No se pudo guardar el archivo.')
      }
      setIncomingFile(null)
    } catch (err) {
      Alert.alert('Error', 'Error al descargar: ' + err)
    } finally {
      setReceiving(false)
      setReceiveProgress(0)
    }
  }

  const saveAlias = () => {
    const trimmed = aliasInput.trim() || 'Mi Celular'
    setAlias(trimmed)
    setAliasInput(trimmed)
    setShowAliasModal(false)
  }

  return {
    isWifi, loading, devices, selectedFile, sending, sendProgress, incomingFile, receiving, receiveProgress, alias, showAliasModal, aliasInput,
    setAliasInput, setShowAliasModal, setIncomingFile, scanNetwork, pickFile, sendFileToDevice, downloadFile, saveAlias
  }
}