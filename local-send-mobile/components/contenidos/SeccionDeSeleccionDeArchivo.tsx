import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SelectedFile } from '../../hooks/useMobileTransfer'

type Props = {
  archivoSeleccionado: SelectedFile | null
  isDark: boolean
  onPick: () => void
}

export function SeccionDeSeleccionDeArchivo({ archivoSeleccionado, isDark, onPick }: Props) {
  return (
    <View style={[styles.fileSection, { backgroundColor: isDark ? '#1e1e24' : '#eaf2ea' }]}>
      <Text style={[styles.fileStatus, { color: isDark ? '#a0a0b0' : '#444' }]}>
        {archivoSeleccionado ? `📂 Listo: ${archivoSeleccionado.name}` : 'Ningún archivo seleccionado'}
      </Text>
      <TouchableOpacity style={styles.pickerButton} onPress={onPick}>
        <Text style={styles.pickerButtonText}>{archivoSeleccionado ? 'Cambiar' : 'Seleccionar Archivo'}</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  fileSection: { padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 15 },
  fileStatus: { fontSize: 14, fontWeight: '500', marginBottom: 10, textAlign: 'center' },
  pickerButton: { backgroundColor: '#2196F3', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  pickerButtonText: { color: '#fff', fontWeight: 'bold' }
})