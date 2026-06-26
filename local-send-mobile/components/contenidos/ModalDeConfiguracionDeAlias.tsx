import React from 'react'
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'

type Props = {
  visible: boolean
  isDark: boolean
  aliasInput: string
  onChangeText: (text: string) => void
  onCancel: () => void
  onSave: () => void
}

export function ModalDeConfiguracionDeAlias({ visible, isDark, aliasInput, onChangeText, onCancel, onSave }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={[styles.modalBox, { backgroundColor: isDark ? '#1e1e24' : '#fff' }]}>
          <Text style={[styles.modalTitle, { color: isDark ? '#fff' : '#111' }]}>¿Cómo te llamás?</Text>
          <TextInput
            style={[styles.modalInput, { color: isDark ? '#fff' : '#111', borderColor: isDark ? '#3a3a45' : '#ddd', backgroundColor: isDark ? '#2a2a32' : '#f5f5f7' }]}
            value={aliasInput}
            onChangeText={onChangeText}
            maxLength={32}
            autoFocus
          />
          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.modalCancel} onPress={onCancel}>
              <Text style={{ color: '#888', fontWeight: 'bold' }}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalSave} onPress={onSave}>
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { width: '80%', borderRadius: 16, padding: 24, elevation: 10 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  modalInput: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  modalCancel: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#2a2a32', alignItems: 'center' },
  modalSave: { flex: 1, padding: 12, borderRadius: 10, backgroundColor: '#4CAF50', alignItems: 'center' }
})