import Slider from '@react-native-community/slider';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import BotaoPrincipal from './src/components/BotaoPrincipal';
import OpcaoJuros from './src/components/OpcaoJuros';
import PainelResultado from './src/components/PainelResultado';
import {
  calcularJuros,
  OPCOES_JUROS,
  parseValorMonetario,
  ResultadoCalculo,
} from './src/utils/juros';

export default function App() {
  const [dinheiroEmprestado, setDinheiroEmprestado] = useState<string>('');
  const [opcaoSelecionadaId, setOpcaoSelecionadaId] = useState<string>('amigo');
  const [taxaPersonalizada, setTaxaPersonalizada] = useState<number>(15);
  const [arredondar, setArredondar] = useState<boolean>(false);
  const [erro, setErro] = useState<string>('');
  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);

  const opcaoAtual =
    OPCOES_JUROS.find((item) => item.id === opcaoSelecionadaId) ?? OPCOES_JUROS[0];

  const taxaEfetiva = opcaoAtual.personalizado
    ? taxaPersonalizada
    : opcaoAtual.taxaPercentual;

  function lidarComCalculo() {
    const valorNumerico = parseValorMonetario(dinheiroEmprestado);

    if (Number.isNaN(valorNumerico) || valorNumerico <= 0) {
      setErro('Informe um valor válido maior que zero (ex.: 100 ou 150,50).');
      setResultado(null);
      return;
    }

    setErro('');
    const calculo = calcularJuros(valorNumerico, taxaEfetiva, arredondar);
    setResultado(calculo);
  }

  function limparCampos() {
    setDinheiroEmprestado('');
    setOpcaoSelecionadaId('amigo');
    setTaxaPersonalizada(15);
    setArredondar(false);
    setErro('');
    setResultado(null);
  }

  return (
    <KeyboardAvoidingView
      style={styles.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cartao}>
          {/* Título */}
          <Text style={styles.titulo}>Calculadora de juros</Text>

          {/* Campo de valor emprestado */}
          <View style={styles.campoGrupo}>
            <TextInput
              style={[styles.input, erro !== '' && styles.inputErro]}
              placeholder="Dinheiro emprestado"
              placeholderTextColor="#79747E"
              keyboardType="decimal-pad"
              value={dinheiroEmprestado}
              onChangeText={(texto) => {
                setDinheiroEmprestado(texto);
                if (erro) setErro('');
              }}
              maxLength={12}
            />
            {erro !== '' && <Text style={styles.textoErro}>{erro}</Text>}
          </View>

          {/* Lista dinâmica de opções de juros */}
          <Text style={styles.pergunta}>Quanto a pessoa é sua amiga?</Text>
          <View style={styles.listaOpcoes}>
            {OPCOES_JUROS.map((opcao) => (
              <OpcaoJuros
                key={opcao.id}
                titulo={
                  opcao.personalizado
                    ? `Taxa personalizada (${taxaPersonalizada}%)`
                    : opcao.titulo
                }
                selecionado={opcao.id === opcaoSelecionadaId}
                onSelecionar={() => setOpcaoSelecionadaId(opcao.id)}
              />
            ))}
          </View>

          {/* Slider condicional quando a taxa personalizada estiver selecionada */}
          {opcaoAtual.personalizado && (
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>
                Ajuste os juros: {taxaPersonalizada}%
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={50}
                step={1}
                value={taxaPersonalizada}
                onValueChange={setTaxaPersonalizada}
                minimumTrackTintColor="#6750A4"
                maximumTrackTintColor="#CAC4D0"
                thumbTintColor="#6750A4"
              />
            </View>
          )}

          {/* Switch de arredondamento */}
          <View style={styles.linhaSwitch}>
            <Text style={styles.textoSwitch}>Arredondar?</Text>
            <Switch
              value={arredondar}
              onValueChange={setArredondar}
              trackColor={{ false: '#CAC4D0', true: '#D0BCFF' }}
              thumbColor={arredondar ? '#6750A4' : '#F4EFF4'}
            />
          </View>

          {/* Painel de resultado */}
          <PainelResultado resultado={resultado} />

          {/* Botões */}
          <BotaoPrincipal titulo="Calcular" onPress={lidarComCalculo} />
          {resultado !== null && (
            <BotaoPrincipal
              titulo="Limpar"
              onPress={limparCampos}
              variante="secundario"
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  conteudo: {
    flexGrow: 1,
    paddingTop: 56,
    paddingBottom: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cartao: {
    width: '100%',
    maxWidth: 440,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1D1B20',
    marginBottom: 24,
  },
  campoGrupo: {
    marginBottom: 22,
  },
  input: {
    fontSize: 18,
    color: '#1D1B20',
    borderBottomWidth: 1.5,
    borderBottomColor: '#79747E',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  inputErro: {
    borderBottomColor: '#B3261E',
  },
  textoErro: {
    marginTop: 6,
    fontSize: 12,
    color: '#B3261E',
  },
  pergunta: {
    fontSize: 15,
    fontWeight: '600',
    color: '#C85A17',
    marginBottom: 10,
  },
  listaOpcoes: {
    marginBottom: 12,
  },
  sliderContainer: {
    backgroundColor: '#F3EDF7',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  sliderLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4F378B',
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 36,
  },
  linhaSwitch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 8,
  },
  textoSwitch: {
    fontSize: 16,
    color: '#1D1B20',
  },
});
