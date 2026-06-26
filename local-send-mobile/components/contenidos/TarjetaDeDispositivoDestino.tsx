import React from 'react'
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native'
import { DiscoveredDevice } from '../../hooks/useMobileTransfer'

type Props = {
  item: DiscoveredDevice
  isDark: boolean
  habilitado: boolean
  onPress: () => void
}

export function TarjetaDeDispositivoDestino({ item, isDark, habilitado, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: isDark ? '#1e1e24' : '#fff', borderColor: isDark ? '#2a2a32' : '#e0e0e0' }]}
      onPress={onPress}
      disabled={!habilitado}
    >
      <Text style={styles.cardIcon}>💻</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.cardAlias, { color: isDark ? '#fff' : '#222' }]}>{item.alias}</Text>
        <Text style={styles.cardIp}>{item.ip}</Text>
      </View>
      {habilitado && <Text style={styles.sendBadge}>Tocar para enviar</Text>}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, padding: 15, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 10, elevation: 2 },
  cardIcon: { fontSize: 26, marginRight: 15 },
  cardAlias: { fontWeight: 'bold', fontSize: 16 },
  cardIp: { color: '#888', fontSize: 12 },
  sendBadge: { color: '#4CAF50', fontWeight: 'bold', fontSize: 12 }
})