import { StyleSheet } from "react-native";
import { colors } from "../../../theme/tokens";

const styles = StyleSheet.create({
    main : {
       borderColor : 'black',
       borderWidth : 1,
       flexDirection : 'column',
       width : 300,
       height : 100,
       borderRadius : 15,
       alignItems : 'center',
       justifyContent : 'center',
       backgroundColor : colors.brand
    },
    title : {
        fontFamily : 'PlusJakartaSans-Bold',
        fontSize : 14,
        fontWeight : '700',
        lineHeight : 14,
        color : colors.white,
    },
    snippet : {
        fontFamily : 'PlusJakartaSans-SemiBold',
        fontSize : 12,
        fontWeight : '500',
        lineHeight : 12,
        color : colors.white,
        marginTop : 10,
    }
})

export default styles;