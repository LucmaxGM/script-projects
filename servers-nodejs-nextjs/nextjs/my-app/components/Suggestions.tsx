type Suggestion = {
    id: string;
    name: string;
};

type SuggestionsProps = {
    suggestions: Suggestion[];
    onAccept: (suggestion: Suggestion) => void;
    onIgnore: (id: string) => void;
    onRefresh: ()=> void;
};

export default function Suggestions({
    suggestions,
    onAccept,
    onIgnore,
    onRefresh
}: SuggestionsProps) {
    return (
        <section className="suggestions">
            <h2>Personas para agregar</h2>
            <button onClick={onRefresh}>Refrescar Solicitudes</button>
            {suggestions.map(suggestion => (
                <div key={suggestion.id} className=" card">
                    <h4>{suggestion.name}</h4>

                    <button onClick={() => onAccept(suggestion)}>
                        Aceptar
                    </button>

                    <button onClick={() => onIgnore(suggestion.id)}>
                        Ignorar
                    </button>
                </div>
            ))}
        </section>
    );
}