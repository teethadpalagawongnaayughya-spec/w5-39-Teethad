import React, { useState, useEffect } from "react";
import {
View,
Text,
FlatList,
StyleSheet,
TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Soda = {
sodaName: string;
sodaPrice: string;
sodaDetail: string;
};

export default function SodaListScreen() {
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

async function removeSoda(index: number) {
const newSoda = allSoda.filter((_, i) => i !== index);
setAllSoda(newSoda);
await AsyncStorage.setItem("soda", JSON.stringify(newSoda));
}

return (
<View style={styles.container}>
<Text style={styles.headerTitle}>List</Text>

<FlatList
data={allSoda}
keyExtractor={(_, i) => i.toString()}
showsVerticalScrollIndicator={false}
renderItem={({ item, index }) => (
<View style={styles.card}>
<View style={styles.topRow}>
<Text style={styles.name}>{item.sodaName}</Text>
<View style={styles.priceBadge}>
<Text style={styles.price}>฿{item.sodaPrice}</Text>
</View>
</View>

<Text style={styles.desc}>{item.sodaDetail}</Text>

<TouchableOpacity
style={styles.deleteBtn}
onPress={() => removeSoda(index)}
>
<Text style={styles.deleteText}>Delete</Text>
</TouchableOpacity>
</View>
)}
ListEmptyComponent={
<View style={styles.emptyBox}>
<Text style={styles.emptyText}>None</Text>
</View>
}
/>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: "#F2F4F8",
padding: 20,
},
headerTitle: {
fontSize: 28,
fontWeight: "800",
color: "#222",
marginBottom: 20,
},
card: {
backgroundColor: "#FFFFFF",
padding: 20,
borderRadius: 18,
marginBottom: 16,
shadowColor: "#000",
shadowOpacity: 0.06,
shadowRadius: 10,
elevation: 5,
},
topRow: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
},
name: {
fontSize: 18,
fontWeight: "700",
color: "#2C2C2C",
},
priceBadge: {
backgroundColor: "#E3F2FD",
paddingHorizontal: 12,
paddingVertical: 6,
borderRadius: 20,
},
price: {
fontSize: 16,
fontWeight: "700",
color: "#1976D2",
},
desc: {
marginTop: 8,
fontSize: 14,
color: "#666",
lineHeight: 20,
},
deleteBtn: {
alignSelf: "flex-end",
marginTop: 12,
paddingHorizontal: 12,
paddingVertical: 6,
},
deleteText: {
color: "#FF5252",
fontWeight: "600",
fontSize: 14,
},
emptyBox: {
marginTop: 80,
alignItems: "center",
},
emptyText: {
fontSize: 16,
color: "#999",
},
});