"use client";
import {useState } from "react";
import FriendCard from "./FriendCard";
import Suggestions from "./Suggestions";
// import {generateSuggestions} from "../pages/api/generateSuggestions";

type Friend = {
    id:string;
    name:string;
    friendship:boolean;
}
type Suggestion = {
    id: string;
    name: string;
}
type HeaderProps = {
    initialSuggestions: Suggestion[];
}
export default function Header({initialSuggestions}: HeaderProps){
const [name, setName] = useState("");
const [friendship, setFriendShip] = useState(false);
const [friends, setFriends] = useState<Friend[]>([]);
const [suggestions, setSuggestions] = useState<Suggestion[]>(initialSuggestions);
async function handleSuggestionRefresh (){
    try {
        const response = await fetch("/api/generateSuggestions");
        if (!response.ok){
            throw new Error("Failed to refresh suggestions");
        }
        const data: Suggestion[] = await response.json();
        setSuggestions(data);
    } catch (error) {
        console.error(error)
    }

}
    const addPerson = () => {
        if(name.trim()===""){
            return
        }
        setFriends(prev=>[
            ...prev,{
                id: crypto.randomUUID(),
                name: name.trim(),
                friendship
            }
        ])
        setName("");
        setFriendShip(false);
    };
    const deleteFriend = (id: string)=> {
        setFriends(prev=>
            prev.filter(friend=> friend.id !== id)
        )
    }
    const toggleFriendship = (id: string) => {
        setFriends(prev=>
            prev.map(friend=> friend.id === id ? {...friend, friendship : !friend.friendship} : friend )
        )
    }
    const acceptSuggestion = (suggestion: Suggestion) => {
        setFriends(prev=>[...prev,{
            id: crypto.randomUUID(),
            name: suggestion.name,
            friendship:true
        }])
        setSuggestions(prev =>
            prev.filter(item => item.id !== suggestion.id)
        );
    }
     const ignoreSuggestion = (id: string) => {
        setSuggestions(prev =>
            prev.filter(item => item.id !== id)
        );
    };
    return (
        <header>
            <div id="addPanel">
            <h1>Mi aplicacion de Next.js</h1>
            <div>
            <h2>Introduza el nombre de quien quiera</h2>
            <input type="text" name="Nombre" placeholder="Nombre de la persona" 
            value={name} onChange={(e)=>setName(e.target.value)}/>
            <label>
            <input type="checkbox" placeholder="Es su amigo/a?"
            checked={friendship} onChange={(e)=>{
                setFriendShip(e.target.checked)
            }} />
            Es su amigo/a?</label>
            <button onClick={addPerson}>Agregar</button>
            </div>
            <h2>Lista de personas agregadas:</h2>
            <div>
                {friends.map((friend)=>{
                   return ( <FriendCard
                    key={friend.id}
                    name={friend.name}
                    friendship={friend.friendship}
                    onDelete={()=> deleteFriend(friend.id)}
                    onToggle={()=> toggleFriendship(friend.id)}
                    /> );
                })}
            </div>
            
            </div>
            <div id="placeforfriends">
            <Suggestions
            suggestions={suggestions}
            onAccept={acceptSuggestion}
            onIgnore={ignoreSuggestion}
            onRefresh={handleSuggestionRefresh}
            />
</div>
        </header>
    )
}