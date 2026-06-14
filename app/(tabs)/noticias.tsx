import { View, TouchableOpacity, Text } from "react-native";
import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: dark ? "black" : "white",
      }}
    >
      <TouchableOpacity
        onPress={() => setDark(!dark)}
      >
        <Text>Trocar Cor</Text>
      </TouchableOpacity>
    </View>
  );
}