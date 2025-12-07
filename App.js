import { StatusBar } from 'expo-status-bar';
import React, {useState} from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Button } from 'react-native';

export default function App() {
  const[number1, setnumber1]= useState('');
  const[number2, setnumber2]= useState('');
  const[result, setResult]= useState('');
  const[Operator, setOperator]=useState(null);
  const[focus, setFocus]= useState(false);


  const handlCalculate=()=> {
    const num1 = parseFloat(number1);
    const num2 = parseFloat(number2);
    let res =0;
 if (Operator === '+') {
      res = num1 + num2;
    } else if (Operator === '-') {
      res = num1 - num2;
    } else if (Operator === '*') {
      res = num1 * num2;
    }
    setResult('Résultat : ' + res);

  };

  const handlClear = () =>{
    setnumber1('');
    setnumber2('');
    setResult('');
    setOperator(null);
  }

  return (
    <View style={styles.container}>

      <TextInput placeholder="entrez la premiere valeur"
      style={[styles.input, focus && {borderColor:'red'}]}
      value={number1}
      onChangeText={setnumber1} 
      onFocus={()=>setFocus(true)}
      onBlur={()=>setFocus(false)}
      />

      <TextInput placeholder="entrez la 2eme valeur"
      style={[styles.input, focus && {borderColor:'red'}]}
      value={number2}
      onChangeText={setnumber2}
      />

      <View style={styles.row}>
      <Pressable style={[styles.opButton, Operator === '+' && styles.selectedOp]}onPress={()=>setOperator('+')}>
        <Text style={styles.opText} >+</Text>
      </Pressable>

       <Pressable style={[styles.opButton, Operator === '-' && styles.selectedOp]}onPress={()=>setOperator('-')}>
        <Text style={styles.opText} >-</Text>
      </Pressable>
      
      <Pressable style={[styles.opButton, Operator === '*' && styles.selectedOp]}onPress={()=>setOperator('*')}>
        <Text style={styles.opText} >*</Text>
      </Pressable>
      
        
      </View>  

      <Button title='Calculate' onPress={handlCalculate}/>
      <Text style={styles.resultText}>{result}</Text> 
      <Button title='clear' color="red" onPress={handlClear} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
   input: { 
    width: '100%', 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 5, 
  }, 
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  opButton: {
    backgroundColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    width: 60,
    alignItems: 'center',
  },
  selectedOp: {
    backgroundColor: '#007BFF', 
  },
  opText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  resultText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 20,
  },
});
