import { Pressable, StyleSheet, Text } from 'react-native';

type BotaoPrincipalProps = {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
};

export default function BotaoPrincipal({
  titulo,
  onPress,
  variante = 'primario',
}: BotaoPrincipalProps) {
  const ehPrimario = variante === 'primario';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.botao,
        ehPrimario ? styles.primario : styles.secundario,
        pressed && styles.pressionado,
      ]}
      onPress={onPress}
      accessibilityRole="button"
    >
      <Text style={[styles.texto, ehPrimario ? styles.textoPrimario : styles.textoSecundario]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primario: {
    backgroundColor: '#6750A4',
  },
  secundario: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#CAC4D0',
  },
  pressionado: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
  },
  textoPrimario: {
    color: '#FFFFFF',
  },
  textoSecundario: {
    color: '#49454F',
  },
});
