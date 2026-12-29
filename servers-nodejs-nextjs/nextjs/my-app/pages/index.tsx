import Header from "../components/Header";
type HomeProps = {
    fechaServidor: string;
}
export default function Home ({fechaServidor}: HomeProps) {
const initialSuggestions = [
        { id: "1", name: "Juan" },
        { id: "2", name: "Jorge" },
        { id: "3", name: "Maria" }
    ];
    return (
        <main>
        <Header initialSuggestions={initialSuggestions}/>
        <p>Renderizado en el servidor: {fechaServidor}</p>
        </main>
    );
}

export async function getServerSideProps() {
    return {
        props: {
            fechaServidor: new Date().toISOString()
        }
    };
}