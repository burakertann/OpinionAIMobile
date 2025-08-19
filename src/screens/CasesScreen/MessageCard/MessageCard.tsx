import { View,Text, TouchableOpacity } from "react-native";
import styles from "../MessageCard/style";


type Props = {
  title: string;
  snippet: string;
  onPress?: () => void;
};

export default function CasesScreen({ title, snippet, onPress }: Props){

    return(
        <TouchableOpacity style={styles.main} onPress={onPress}>
            <View style={{ flex: 1 ,flexDirection : 'column',alignItems : 'center',justifyContent : 'center'}}>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.snippet} numberOfLines={1}>{snippet}</Text>
            </View>
        </TouchableOpacity>
    );
}