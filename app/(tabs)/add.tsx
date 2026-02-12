import React, { useState, useEffect } from "react";
import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Soda = {
sodaName: string;
sodaPrice: string;
sodaDetail: string;
};


export default function Home() {
const [sodaName, setSodaName] = useState("");
const [price, setPrice] = useState("");
const [detail, setDetail] = useState("");
const [allSoda, setAllSoda] = useState<Soda[]>([]);


useEffect(() => {
loadSoda();
}, [allSoda]);

async function loadSoda() {
const data = await AsyncStorage.getItem("soda");
if (data) {
setAllSoda(JSON.parse(data));
}
}

async function addSoda() {
if (!sodaName || !price) return;

const soda = {
sodaName,
sodaPrice: price,
sodaDetail: detail,
};

const newSoda = [...allSoda, soda];
await AsyncStorage.setItem("soda", JSON.stringify(newSoda));
setAllSoda(newSoda);

setSodaName("");
setPrice("");
setDetail("");
}

return (
<ScrollView style={styles.container}>
<Text style={styles.header}>Add item</Text>

<View style={styles.card}>
<View style={styles.inputGroup}>
<Text style={styles.label}>Name</Text>
<TextInput
style={styles.input}
value={sodaName}
onChangeText={setSodaName}
placeholder="Fanta/ Coke"
/>
</View>

<View style={styles.inputGroup}>
<Text style={styles.label}>Price (Bath)</Text>
<TextInput
style={styles.input}
value={price}
onChangeText={setPrice}
keyboardType="numeric"
placeholder="20"
/>
</View>

<View style={styles.inputGroup}>
<Text style={styles.label}>Dtails</Text>
<TextInput
style={[styles.input, styles.textArea]}
value={detail}
onChangeText={setDetail}
placeholder="Size / Flavor"
multiline
/>
</View>

<TouchableOpacity style={styles.button} onPress={addSoda}>
<Text style={styles.buttonText}>Save</Text>
</TouchableOpacity>
</View>
</ScrollView>
);
}


const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#F2F4F8",
padding: 24,
},
header: {
fontSize: 28,
fontWeight: "800",
marginBottom: 20,
color: "#222",
},
card: {
backgroundColor: "#fff",
borderRadius: 20,
padding: 24,
shadowColor: "#000",
shadowOpacity: 0.06,
shadowRadius: 12,
elevation: 6,
},
inputGroup: {
marginBottom: 18,
},
label: {
fontSize: 14,
fontWeight: "600",
marginBottom: 6,
color: "#555",
},
input: {
borderWidth: 1,
borderColor: "#E1E5EA",
borderRadius: 12,
padding: 14,
fontSize: 16,
backgroundColor: "#FAFAFA",
},
textArea: {
height: 90,
textAlignVertical: "top",
},
button: {
marginTop: 10,
backgroundColor: "#FF5252",
paddingVertical: 16,
borderRadius: 14,
alignItems: "center",
},
buttonText: {
color: "#fff",
fontSize: 17,
fontWeight: "700",
},
});