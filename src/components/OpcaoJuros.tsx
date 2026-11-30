import { Pressable, StyleSheet, Text, View } from 'react-native';

type OpcaoJurosProps = {
  titulo: string;
  selecionado: boolean;
  onSelecionar: () => void;
};

export default function OpcaoJuros({
  titulo,
  selecionado,
  onSelecionar,
}: OpcaoJurosProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        selecionado && styles.containerSelecionado,
        pressed && styles.containerPressionado,
      ]}
      onPress={onSelecionar}
      accessibilityRole="radio"
      accessibilityState={{ selected: selecionado }}
    >
      <View style={[styles.radioExterno, selecionado && styles.radioExternoAtivo]}>
        {selecionado && <View style={styles.radioInterno} />}
      </View>

      <Text style={[styles.titulo, selecionado && styles.tituloSelecionado]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginBottom: 4,
  },
  containerSelecionado: {
    backgroundColor: '#F3EDF7',
  },
  containerPressionado: {
    opacity: 0.75,
  },
  radioExterno: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#49454F',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  radioExternoAtivo: {
    borderColor: '#6750A4',
  },
  radioInterno: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#6750A4',
  },
  titulo: {
    flex: 1,
    fontSize: 15,
    color: '#1D1B20',
  },
  tituloSelecionado: {
    fontWeight: '600',
    color: '#4F378B',
  },
});
