import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

type Props = {
  titulo: string
  porcentaje: number
  colorBarra?: string
}

export function BarraDeProgresoDeTransferencia({ titulo, porcentaje, colorBarra = '#4CAF50' }: Props) {
  return (
    <View style={styles.progressBox}>
      <Text style={{ color: '#fff', marginBottom: 5 }}>{titulo}: {porcentaje}%</Text>
      {/* CAMBIADO: Antes decía <div>, ahora es <View> */}
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${porcentaje}%`, backgroundColor: colorBarra }]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  progressBox: { backgroundColor: '#333', padding: 15, borderRadius: 10, marginBottom: 15 },
  progressBarBg: { height: 8, backgroundColor: '#555', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%' }
})