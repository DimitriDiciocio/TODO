import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import colors from "../design/colors";
import {useNavigation} from "@react-navigation/native";

export default function BtnCont({text, num, page, isGreen = false}) {

    const navigation = useNavigation()

    function mudarPagina() {
        if (page) {
            navigation.navigate(page)
        }
    }

    let cont = {
        backgroundColor: colors.purple_light,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 50,
        width: 25,
        height: 25,
    }
    let textCont = {
        color: colors.purple_dark,
        fontSize: 12,
        fontWeight: "bold",
    }

    if (isGreen) {
        textCont.color = colors.green_dark
        cont.backgroundColor = colors.green_light
    }

    return(
        <TouchableOpacity onPress={(mudarPagina)} style={styles.btn}>
            <Text style={styles.texto}>{text}</Text>
            <View style={cont}>
                <Text style={textCont}>{num}</Text>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    btn: {
        flexDirection: "row",
        gap: 10,
        justifyContent: "flex-start",
        alignItems: "center",
    },
    texto: {
        color: colors.gray_500,
        fontSize: 20,
        fontWeight: "bold",
    },
    cont: {
        backgroundColor: colors.purple_light,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 50,
        padding: 10,
    },
    textCont: {
        color: colors.purple_dark,
        fontSize: 12,
        fontWeight: "bold",
    }
})