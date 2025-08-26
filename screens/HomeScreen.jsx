import {ScrollView, StyleSheet, View} from "react-native";
import Header from "../components/Header";
import FormCadastro from "../components/FormCadastro";
import BtnCont from "../components/BtnCont";
import colors from "../design/colors";
import Search from "../components/Search";
import EmptyList from "../components/EmptyList";
import Card from "../components/Card";
import {useState} from "react";

export default function HomeScreen() {
    const [lista, setLista] = useState([])
    const [novaTarefa, setNovaTarefa] = useState("")
    const [query, setQuery] = useState("")

    function numTarefasConcluidas() {
        let concluidas = lista.filter(x => x.concluido)
        return concluidas.length
    }
    function numTarefasAtivas() {
        let ativas = lista.filter(x => !x.concluido)
        return ativas.length
    }

    function concluirTarefa(index) {
        let aux = [...lista]
        aux[index].concluido = !aux[index].concluido
        aux.sort((a, b) => a.concluido - b.concluido)
        setLista(aux)
    }

    function excluirTarefa(index) {
        let aux = [...lista]
        aux.splice(index,1)
        setLista(aux)
    }


    function cadastrarTarefa() {
        let aux = [
            ...lista,
            {
                tarefa: novaTarefa,
                concluido: false
            }
        ]
        setLista(aux);
        setNovaTarefa("")
    }

    return (
        <ScrollView>
            <Header/>
            <FormCadastro fnCadastrar={cadastrarTarefa} texto={novaTarefa} setTexto={setNovaTarefa} />
            <View style={styles.botoes}>
                <BtnCont text={"Tarefas Criadas"} num={numTarefasAtivas()}/>
                <BtnCont text={"Concluídas"} num={numTarefasConcluidas()} isGreen={true}/>
            </View>
            <Search query={query} setQuery={setQuery} />

            {lista.length > 0 ? (
                lista.map((item, index) =>
                    item.tarefa.toLowerCase().includes(query.toLowerCase()) ? (
                        <Card
                            key={index}
                            concluido={item.concluido}
                            texto={item.tarefa}
                            fnConcluir={() => concluirTarefa(index)}
                            fnExcluir={() => excluirTarefa(index)}
                        />
                    ) : null
                )
            ) : (
                <EmptyList />
            )}

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    botoes: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 20,
        marginTop: 30,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray_200,
        paddingBottom: 20
    }
})