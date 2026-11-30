import { StyleSheet, Text, View } from 'react-native';
import { formatarReal, ResultadoCalculo } from '../utils/juros';

type PainelResultadoProps = {
  resultado: ResultadoCalculo | null;
};

export default function PainelResultado({ resultado }: PainelResultadoProps) {
  const valorExibido = resultado ? resultado.valorFinal : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>A pessoa deve te pagar:</Text>
      <Text style={styles.valorFinal}>{formatarReal(valorExibido)}</Text>

      {resultado ? (
        <View style={styles.detalhes}>
          <Text style={styles.detalheTexto}>
            Emprestado: {formatarReal(resultado.valorOriginal)}
          </Text>
          <Text style={styles.detalheTexto}>
            Juros ({resultado.taxaPercentual}%): {formatarReal(resultado.valorJuros)}
            {resultado.arredondado ? ' (arredondado)' : ''}
          </Text>
        </View>
      ) : (
        <Text style={styles.dica}>
          Digite o valor emprestado, escolha o nível de amizade e toque em Calcular.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#F8FAF8',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8E2',
    marginTop: 8,
    marginBottom: 22,
  },
  rotulo: {
    alignSelf: 'flex-start',
    fontSize: 14,
    color: '#49454F',
    marginBottom: 10,
  },
  valorFinal: {
    fontSize: 38,
    fontWeight: '700',
    color: '#388E3C',
    letterSpacing: 0.5,
  },
  detalhes: {
    marginTop: 12,
    alignItems: 'center',
  },
  detalheTexto: {
    fontSize: 13,
    color: '#5F6368',
    marginTop: 2,
  },
  dica: {
    marginTop: 10,
    fontSize: 12,
    color: '#79747E',
    textAlign: 'center',
  },
});
