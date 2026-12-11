import { useEffect, useState } from 'react'
import {
  Button,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native'

export default function EditCartItemModal({
  visible,
  item,
  onClose,
  onSave
}: any) {
  const [form, setForm] = useState<any>(null)

  useEffect(() => {
    if (!item) return
    setForm({ ...item })
  }, [item])

  if (!visible || !form) return null

  const updateField = (key: string, value: any) => {
    setForm((prev: any) => ({ ...prev, [key]: value }))
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.modal}>
          <Text style={styles.title}>Editar producto</Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Input label="REF" value={form.ref} onChange={(v: any) => updateField('ref', v)} />
            <Input label="CODBAR" value={form.codbar} onChange={(v: any) => updateField('codbar', v)} />
            <Input label="Nombre" value={form.nombre} onChange={(v: any) => updateField('nombre', v)} />
            {/* <Input label="Nuevo" value={String(form.nuevo)} onChange={(v: any) => updateField('nuevo', Number(v) || 0)} /> */}
            {/* <Input label="Bodega" value={String(form.bodega)} onChange={(v: any) => updateField('bodega', Number(v) || 0)} /> */}
            <Input label="Precio" value={String(form.precio)} onChange={(v: any) => updateField('precio', Number(v) || 0)} />
            {/* <Input label="Precio Sticker" value={form.precioSticker} onChange={(v: any) => updateField('precioSticker', v)} editable={false} /> */}
            <Input label="Cantidad" value={String(form.cantidad)} onChange={(v: any) => updateField('cantidad', Math.max(1, Number(v) || 1))} />
            {/* <Input label="Operación" value={String(form.operacion)} onChange={(v: any) => updateField('operacion', Number(v) || 0)} /> */}
            {/* <Input label="Operación Talla" value={form.operacionTalla} onChange={(v: any) => updateField('operacionTalla', v)} /> */}
            {/* <Input label="Operación Nombre" value={form.operacionNombre} onChange={(v: any) => updateField('operacionNombre', v)} /> */}
            {/* <Input label="Operación Ref" value={form.operacionRef} onChange={(v: any) => updateField('operacionRef', v)} /> */}
            {/* <Input label="Familia" value={form.familia} onChange={(v: any) => updateField('familia', v)} /> */}
            {/* <Input label="Búsqueda" value={form.busqueda} onChange={(v: any) => updateField('busqueda', v)} /> */}
          </ScrollView>

          <View style={styles.row}>
            <Button title="Cancelar" onPress={onClose} />
            <Button
              title="Guardar"
              onPress={() => {
                onSave(form)
                onClose()
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

/* ------------------ COMPONENTE INPUT ------------------ */

function Input({ label, value, onChange }: any) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
      />
    </>
  )
}

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modal: {
    width: '90%',
    maxHeight: '85%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center'
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 6
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12
  }
})
