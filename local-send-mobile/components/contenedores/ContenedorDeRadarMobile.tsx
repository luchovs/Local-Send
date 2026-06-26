import React from 'react'
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StatusBar, StyleSheet } from 'react-native'
import { DiscoveredDevice } from '../../hooks/useMobileTransfer'

type Props = {
  isDark: boolean
  isWifi: boolean | null
  loading: boolean
  devices: DiscoveredDevice[]
  headerRow: React.ReactNode
  bannerArchivo?: React.ReactNode
  progresoDescarga?: React.ReactNode
  seccionArchivo: React.ReactNode
  progresoEnvio?: React.ReactNode
  onScan: () => void
  renderDevice: (item: DiscoveredDevice) => React.ReactElement
  modalConfig: React.ReactNode
}

export function ContenedorDeRadarMobile({
  isDark, isWifi, loading, devices, headerRow, bannerArchivo, progresoDescarga, seccionArchivo, progresoEnvio, onScan, renderDevice, modalConfig
}: Props) {
  if (isWifi === false) {
    return (
      <View style={[styles.container, { backgroundColor: isDark ? '#121214' : '#f5f5f7' }]}>
        <Text style={styles.errorText}>⚠️ Se requiere conexión Wi-Fi</Text>
      </View>
    )
  }

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#121214' : '#f5f5f7' }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {headerRow}
      {modalConfig}
      {bannerArchivo}
      {progresoDescarga}
      {seccionArchivo}
      {progresoEnvio}

      <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={onScan} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Buscar Computadoras</Text>}
      </TouchableOpacity>

      <Text style={[styles.subtitle, { color: isDark ? '#a0a0b0' : '#666' }]}>Dispositivos destinos detectados:</Text>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.ip}
        renderItem={({ item }) => renderDevice(item)}
        ListEmptyComponent={!loading ? <Text style={styles.emptyText}>No hay PCs en vista. Activá el radar de arriba.</Text> : null}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  errorText: { textAlign: 'center', fontSize: 16, fontWeight: 'bold', marginTop: 40, color: '#F44336' },
  subtitle: { fontSize: 14, marginTop: 15, marginBottom: 8, fontWeight: '600' },
  button: { backgroundColor: '#4CAF50', padding: 14, borderRadius: 10, alignItems: 'center', marginVertical: 5 },
  buttonDisabled: { backgroundColor: '#6ca86e' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 20, fontStyle: 'italic' }
})