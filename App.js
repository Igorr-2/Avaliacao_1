import { useState } from 'react';
import { StyleSheet, Text, View, Switch, Button, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';

export default function App() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [sexo, setSexo] = useState("Masculino");
  const [limite, setLimite] = useState(500);
  const [estudante, setEstudante] = useState(false);
  const [dadosCliente, setDadosCliente] = useState(null);

  function handleCadastro() {
    const idadeNum = parseInt(idade);

    if (nome.trim() === "") {
      alert("Por favor, preencha o campo Nome.");
      return;
    }

    if (isNaN(idadeNum) || idadeNum <= 0) {
      alert("Por favor, preencha o campo Idade com um valor numérico válido.");
      return;
    }

    setDadosCliente({
      nome,
      idade: idadeNum,
      sexo,
      limite: limite.toFixed(2),
      estudante,
    });

    setNome("");
    setIdade("");
    setSexo("Masculino");
    setLimite(500);
    setEstudante(false);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro Bancário</Text>

      <View style={styles.cadastro}>
        <TextInput
          style={styles.input}
          onChangeText={setNome}
          placeholder='Digite seu nome'
          value={nome}
        />

        <TextInput
          style={styles.input}
          onChangeText={setIdade}
          placeholder='Digite sua idade'
          keyboardType="numeric"
          value={idade}
        />

        <Picker
          selectedValue={sexo}
          onValueChange={(itemValue) => setSexo(itemValue)}
          style={styles.picker}
        >
          <Picker.Item value='Masculino' label='Masculino' />
          <Picker.Item value='Feminino' label='Feminino' />
        </Picker>

        <Text style={styles.limiteTexto}>
          Limite Solicitado: R$ {limite.toFixed(2)}
        </Text>

        <Slider
          value={limite}
          minimumValue={0}
          maximumValue={2000}
          onValueChange={setLimite}
          style={styles.slider}
          minimumTrackTintColor="#007bff"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#007bff"
        />

        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Você é estudante?</Text>
          <Switch
            value={estudante}
            onValueChange={setEstudante}
            thumbColor={estudante ? "#007bff" : "#f4f3f4"}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
          />
        </View>

        <View style={styles.button}>
          <Button
            title="Cadastrar"
            color="#007bff"
            onPress={handleCadastro}
          />
        </View>
      </View>

      {dadosCliente && (
        <View style={styles.resultado}>
          <Text style={styles.resultadoTitulo}>Dados do Cliente:</Text>
          <Text>Nome: {dadosCliente.nome}</Text>
          <Text>Idade: {dadosCliente.idade}</Text>
          <Text>Sexo: {dadosCliente.sexo}</Text>
          <Text>Limite: R$ {dadosCliente.limite}</Text>
          <Text>Estudante: {dadosCliente.estudante ? "Sim" : "Não"}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
    color: '#007bff',
  },
  cadastro: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 20,
    marginTop: 10,
    width: '100%',
  },
  input: {
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  picker: {
    height: 45,
    width: '100%',
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  limiteTexto: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
    fontWeight: 'bold',
  },
  slider: {
    width: '100%',
    height: 40,
    marginTop: 5,
    marginBottom: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    marginTop: 10,
  },
  resultado: {
    marginTop: 30,
    backgroundColor: '#e9f2ff',
    padding: 15,
    borderRadius: 8,
    borderColor: '#007bff',
    borderWidth: 1,
  },
  resultadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#007bff',
  },
});
