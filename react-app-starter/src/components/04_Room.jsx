import Hall from "./05_Hall";

export default function Room() {
    
    return (
        <div className="flex flex-col justify-center items-center p-5 bg-green-800 w-[90%]">
            <h1>Room</h1>
            <Hall/>
        </div>
    );
}