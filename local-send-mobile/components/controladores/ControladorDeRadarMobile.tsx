import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import { useMobileTransfer } from '../../hooks/useMobileTransfer'
import { useColorScheme } from 'react-native'
import { ContenedorDeRadarMobile } from '../contenedores/ContenedorDeRadarMobile'
import { TarjetaDeDispositivoDestino } from '../contenidos/TarjetaDeDispositivoDestino'
import { BannerDeArchivoEntrante } from '../contenidos/BannerDeArchivoEntrante'
import { BarraDeProgresoDeTransferencia } from '../contenidos/BarraDeProgresoDeTransferencia'
import { SeccionDeSeleccionDeArchivo } from '../contenidos/SeccionDeSeleccionDeArchivo'
import { ModalDeConfiguracionDeAlias } from '../contenidos/ModalDeConfiguracionDeAlias'

export function ControladorDeRadarMobile() {
  const isDark = useColorScheme() === 'dark'
  const state = useMobileTransfer()

  const abrirAlertaDescarga = () => {
    if (!state.incomingFile) return
    Alert.alert(
      '📥 Archivo entrante',
      `La PC quiere enviarte:\n"${state.incomingFile.name}"\n(${(state.incomingFile.size / 1024).toFixed(1)} KB)`,
      [
        { text: 'Rechazar', style: 'cancel', onPress: () => state.setIncomingFile(null) },
        { text: 'Descargar', onPress: state.downloadFile }
      ]
    )
  }

  const renderHeader = () => (
    <View style={styles.headerRow}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#111' }]}>LocalSend</Text>
      <TouchableOpacity
        style={[styles.aliasButton, { borderColor: isDark ? '#3a3a45' : '#ddd' }]}
        onPress={() => { state.setAliasInput(state.alias); state.setShowAliasModal(true) }}
      >
        <Text style={[styles.aliasButtonText, { color: isDark ? '#a0a0b0' : '#555' }]}>✏️ {state.alias}</Text>
      </TouchableOpacity>
    </View>
  )

  return (
    <ContenedorDeRadarMobile
      isDark={isDark}
      isWifi={state.isWifi}
      loading={state.loading}
      devices={state.devices}
      headerRow={renderHeader()}
      bannerArchivo={state.incomingFile && !state.receiving ? (
        <BannerDeArchivoEntrante incomingFile={state.incomingFile} isDark={isDark} onPress={abrirAlertaDescarga} />
      ) : undefined}
      progresoDescarga={state.receiving ? (
        <BarraDeProgresoDeTransferencia titulo="Descargando" porcentaje={state.receiveProgress} colorBarra="#2196F3" />
      ) : undefined}
      seccionArchivo={
        <SeccionDeSeleccionDeArchivo archivoSeleccionado={state.selectedFile} isDark={isDark} onPick={state.pickFile} />
      }
      progresoEnvio={state.sending ? (
        <BarraDeProgresoDeTransferencia titulo="Enviando" porcentaje={state.sendProgress} />
      ) : undefined}
      onScan={state.scanNetwork}
      modalConfig={
        <ModalDeConfiguracionDeAlias
          visible={state.showAliasModal}
          isDark={isDark}
          aliasInput={state.aliasInput}
          onChangeText={state.setAliasInput}
          onCancel={() => state.setShowAliasModal(false)}
          onSave={state.saveAlias}
        />
      }
      renderDevice={(item) => (
        <TarjetaDeDispositivoDestino
          key={item.ip}
          item={item}
          isDark={isDark}
          habilitado={!!state.selectedFile && !state.sending}
          onPress={() => state.sendFileToDevice(item.ip)}
        />
      )}
    />
  )
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold' },
  aliasButton: { borderWidth: 1, borderRadius: 20, paddingVertical: 6, paddingHorizontal: 12 },
  aliasButtonText: { fontSize: 13, fontWeight: '500' }
})