import { Button } from "@/components/ui/button";

const Card = () => {
  return (
    <div className="flex flex-col md:flex-row w-full items-center justify-center bg-amber-50 mt-4 border border-gray-300 rounded-lg overflow-hidden">
      <div className="w-full bg-blue-500 flex justify-center items-center ">
        left
      </div>

      <div className="w-full bg-blue-950 flex justify-center flex-col h-64">
        <h1 className="text-white text-5xl md:text-6xl font-black uppercase tracking-tighter">
          Devórame Despacio
        </h1>
        <p className="text-gray-400 text-sm  leading-relaxed mb-1 h-auto">
          A raw exploration of solitude and rhythm. Midnight Echoes strips back
          the layers to reveal the beating heart of Dialeus new direction.
        </p>
          <div className="mt-4 flex gap-4">
        <Button>Stream</Button>
        <Button>Stream</Button>
      </div>
      </div>

    
    </div>
  );
};

export default Card;
