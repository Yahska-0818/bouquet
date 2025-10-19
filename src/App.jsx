import React, { useState, useMemo } from 'react';

const Rose = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
            <div className="absolute bottom-[35px] left-1/2 rotate-45 bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
            {[45, 105, 165, 225, 285, 345].map((rot, i) => (
                <div key={rot} className="absolute top-3 left-4 w-7 h-7 [border-radius:50%_50%_0_50%] shadow-lg" style={{ background: 'radial-gradient(circle, #f87171, #ef4444)', transform: `rotate(${rot}deg)`, zIndex: i % 3 + 2 }}></div>
            ))}
            {[45, 165, 285].map(rot => (
                <div key={rot} className="absolute top-[17px] left-[21px] w-[18px] h-[18px] [border-radius:50%_50%_0_50%] shadow-inner" style={{ background: 'radial-gradient(circle, #fca5a5, #ef4444)', transform: `rotate(${rot}deg)`, zIndex: 5 }}></div>
            ))}
            <div className="absolute top-6 left-6 w-3 h-3 bg-red-700 rounded-full z-[5]"></div>
        </div>
    </div>
);

const Daisy = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
            <div className="absolute bottom-[35px] left-1/2 rotate-45 bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>

        <div className="relative">
            <div
                className="absolute top-6 left-[19px] w-[22px] h-[22px] rounded-full z-10 shadow-inner"
                style={{ background: 'radial-gradient(circle, #fcd34d, #f59e0b)' }}
            ></div>
            {Array.from({ length: 12 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute top-[14px] left-[25px] w-[10px] h-8 bg-gradient-to-b from-white to-gray-100 rounded-full origin-bottom shadow-sm"
                    style={{ transform: `rotate(${i * 30}deg)` }}
                ></div>
            ))}
        </div>
    </div>
);

const Tulip = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
            <div className="absolute left-[2px] w-[26px] h-[45px] bg-gradient-to-b from-purple-400 to-purple-500 [border-radius:50%_50%_20%_20%] shadow-md rotate-[-25deg]"></div>
            <div className="absolute right-[2px] w-[26px] h-[45px] bg-gradient-to-b from-purple-400 to-purple-500 [border-radius:50%_50%_20%_20%] shadow-md rotate-[25deg]"></div>
            <div className="absolute left-[17px] w-[26px] h-[50px] bg-gradient-to-b from-purple-400 to-purple-500 [border-radius:50%_50%_20%_20%] shadow-md rotate-[-5deg] z-10"></div>
        </div>
    </div>
);


const Sunflower = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
            <div className="absolute bottom-[35px] left-1/2 rotate-45 bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
             <div className="absolute top-[22px] left-[15px] w-[30px] h-[30px] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-amber-900 to-amber-950 rounded-full z-10 shadow-inner"></div>
            {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="absolute top-2.5 left-[22.5px] w-[15px] h-[35px] bg-gradient-to-b from-yellow-400 to-amber-500 [border-radius:40%_40%_10%_10%] origin-bottom shadow-sm" style={{ transform: `rotate(${i * 30}deg)` }}></div>
            ))}
        </div>
    </div>
);

const Lavender = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-green-700 rounded"></div>
        <div className="relative">
            {Array.from({ length: 10 }).map((_, i) => (
                <div
                    key={i}
                    className="absolute w-2 h-2 rounded-full shadow-[0_0_3px_rgba(147,51,234,0.4)]"
                    style={{
                        background: 'radial-gradient(circle, #c084fc, #7c3aed)',
                        top: `${i * 6}px`,
                        left: `calc(50% + ${i % 2 === 0 ? -7 : 1}px)`
                    }}
                ></div>
            ))}
        </div>
    </div>
);


const Bluebell = () => (
    <div className="relative w-[60px] h-[100px]">

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-[70px] bg-gradient-to-r from-green-400 to-green-500 rounded-sm"></div>

        <div className="relative">
            {[10, 30, 50].map((top, i) => (
                <div
                    key={i}
                    className="absolute left-1/2 w-10 h-10"
                    style={{
                        top: `${top}px`,
                        transform: `translateX(-50%) rotate(${i === 0 ? -5 : i === 1 ? 5 : -8}deg)`
                    }}
                >
                    {[-20, 0, 20].map((angle, j) => (
                        <div
                            key={j}
                            className="absolute top-0 left-1/2 w-[18px] h-[25px] bg-gradient-to-b from-blue-400 to-blue-500 rounded-t-[50%] shadow-md"
                            style={{
                                transform: `translateX(-50%) rotate(${angle}deg)`
                            }}
                        ></div>
                    ))}
                </div>
            ))}
        </div>
    </div>
);


const Lily = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-[30px] left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="absolute top-0 left-[17.5px] w-[25px] h-[60px] bg-gradient-to-b from-yellow-200 to-yellow-300 [border-radius:50%_50%_20%_20%] origin-bottom shadow-md border border-white/30" style={{ transform: `rotate(${i * 60}deg)`, zIndex: i < 3 ? 2 : 1 }}></div>
            ))}
             {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="absolute top-[30px] left-1/2 w-0.5 h-5 bg-red-300 rounded-sm origin-bottom z-[3]" style={{ transform: `translateX(-50%) rotate(${i * 30 - 45}deg)` }}>
                    <div className="absolute -top-0.5 -left-0.5 w-1 h-1 bg-red-500 rounded-full"></div>
                </div>
            ))}
        </div>
    </div>
);

const Peony = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
            {Array.from({ length: 8 }).map((_, i) => (
                <div
                    key={`outer-${i}`}
                    className="absolute top-2.5 left-2.5 w-10 h-10 rounded-full shadow-inner"
                    style={{
                        background: 'radial-gradient(circle, #f9a8d4, #ec4899)',
                        transform: `rotate(${i * 45}deg)`
                    }}
                ></div>
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
                <div
                    key={`middle-${i}`}
                    className="absolute top-[15px] left-[15px] w-[30px] h-[30px] rounded-full z-10 shadow-inner"
                    style={{
                        background: 'radial-gradient(circle, #f9a8d4, #ec4899)',
                        transform: `rotate(${i * 60}deg)`
                    }}
                ></div>
            ))}
            {Array.from({ length: 4 }).map((_, i) => (
                <div
                    key={`inner-${i}`}
                    className="absolute top-5 left-5 w-5 h-5 rounded-full z-20 shadow-inner"
                    style={{
                        background: 'radial-gradient(circle, #f9a8d4, #ec4899)',
                        transform: `rotate(${i * 90}deg)`
                    }}
                ></div>
            ))}
        </div>
    </div>
);


const Daffodil = () => (
    <div className="relative w-[60px] h-[100px]">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded">
            <div className="absolute bottom-5 left-1/2 -translate-x-full rotate-[-45deg] bg-gradient-to-tr from-green-500 to-green-600 w-[10px] h-[25px] [border-radius:50%_0] shadow-md"></div>
        </div>
        <div className="relative">
            <div className="absolute top-[22px] left-[17.5px] w-[25px] h-[25px] bg-orange-500 rounded-full z-20 shadow-inner border-2 border-orange-400"></div>
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="absolute top-2.5 left-5 w-5 h-10 bg-gradient-to-b from-yellow-200 to-yellow-400 rounded-full origin-bottom z-10" style={{ transform: `rotate(${i * 60}deg)` }}></div>
            ))}
        </div>
    </div>
);

const ForgetMeNot = () => (
    <div className="relative w-[60px] h-[100px]">

        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-[60px] bg-gradient-to-r from-green-400 to-green-500 rounded"></div>

        <div className="relative">
            {[{top: '10px', left: '20px'}, {top: '25px', left: '30px'}, {top: '15px', left: '40px'}, {top: '30px', left: '15px'}].map((pos, i) => (
                <div key={i} className="absolute" style={{ top: pos.top, left: pos.left }}>
                    {Array.from({ length: 5 }).map((_, p) => (
                        <div
                            key={p}
                            className="absolute w-[10px] h-[10px] bg-blue-300 rounded-full"
                            style={{
                                top: '5px',
                                left: '5px',
                                transform: `rotate(${p * 72}deg) translate(6px)`
                            }}
                        ></div>
                    ))}
                    <div className="absolute top-[7px] left-[7px] w-[6px] h-[6px] bg-yellow-300 rounded-full z-10 shadow-sm"></div>
                </div>
            ))}
        </div>
    </div>
);


const BabysBreath = () => (
  <div className="relative w-[60px] h-[100px]">
    {[...Array(3)].map((_, i) => (
      <div
        key={i}
        className="absolute bottom-0 left-1/2 w-0.5 bg-green-500"
        style={{
          height: `${45 + i * 5}px`,
          transform: `translateX(-50%) rotate(${[-15, 0, 15][i]}deg)`,
        }}
      >
        {[...Array(4)].map((_, j) => (
          <div
            key={j}
            className="absolute w-2 h-2 rounded-full bg-white"
            style={{
              top: `${j * 10 + 2}px`,
              left: `${j % 2 === 0 ? -4 : 6}px`,
              boxShadow:
                '0 0 6px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.6)',
            }}
          ></div>
        ))}
      </div>
    ))}
  </div>
);


const FLOWERS_DATA = [
    { id: 'rose', name: 'Rose', component: Rose },
    { id: 'daisy', name: 'Daisy', component: Daisy },
    { id: 'tulip', name: 'Tulip', component: Tulip },
    { id: 'sunflower', name: 'Sunflower', component: Sunflower },
    { id: 'lavender', name: 'Lavender', component: Lavender },
    { id: 'bluebell', name: 'Bluebell', component: Bluebell },
    { id: 'lily', name: 'Lily', component: Lily },
    { id: 'peony', name: 'Peony', component: Peony },
    { id: 'daffodil', name: 'Daffodil', component: Daffodil },
    { id: 'forget-me-not', name: 'Forget-Me-Not', component: ForgetMeNot }
];

const BABY_BREATH_DATA = { id: 'babys-breath', name: "Baby's Breath", component: BabysBreath };

const BOUQUET_SLOTS = [
    { x: 0, y: 0, r: 0, s: 1, z: 15 }, { x: -40, y: 5, r: -15, s: 1, z: 14 }, { x: 40, y: 5, r: 15, s: 1, z: 14 }, { x: -80, y: 15, r: -25, s: 1, z: 13 }, { x: 80, y: 15, r: 25, s: 1, z: 13 },
    { x: -20, y: 40, r: -10, s: 0.95, z: 12 }, { x: 20, y: 40, r: 10, s: 0.95, z: 12 }, { x: 60, y: 45, r: 20, s: 0.95, z: 11 }, { x: -60, y: 45, r: -20, s: 0.95, z: 11 }, { x: 0, y: 50, r: 0, s: 0.95, z: 10 },
    { x: -40, y: 70, r: -15, s: 0.9, z: 9 }, { x: 40, y: 70, r: 15, s: 0.9, z: 9 }, { x: 80, y: 65, r: 28, s: 0.9, z: 8 }, { x: -80, y: 65, r: -28, s: 0.9, z: 8 }, { x: 0, y: 85, r: 5, s: 0.9, z: 7 },
    { x: -20, y: 100, r: -10, s: 0.85, z: 6 }, { x: 20, y: 100, r: 10, s: 0.85, z: 6 }, { x: 60, y: 95, r: 20, s: 0.85, z: 5 }, { x: -60, y: 95, r: -20, s: 0.85, z: 5 },
    { x: 0, y: 120, r: 0, s: 0.8, z: 4 }, { x: -40, y: 115, r: -15, s: 0.8, z: 3 }, { x: 40, y: 115, r: 15, s: 0.8, z: 3 }, { x: -20, y: 135, r: -5, s: 0.75, z: 2 }, { x: 20, y: 135, r: 5, s: 0.75, z: 2 }, { x: 0, y: 140, r: 0, s: 0.7, z: 1 },
    { x: 0, y: 160, r: 0, s: 0.65, z: 0 }, { x: -30, y: 155, r: -10, s: 0.65, z: -1 }, { x: 30, y: 155, r: 10, s: 0.65, z: -1 }, { x: -60, y: 150, r: -20, s: 0.65, z: -2 }, { x: 60, y: 150, r: 20, s: 0.65, z: -2 },
    { x: 0, y: 180, r: 5, s: 0.6, z: -3 }, { x: -40, y: 175, r: -15, s: 0.6, z: -4 }, { x: 40, y: 175, r: 15, s: 0.6, z: -4 }, { x: -80, y: 170, r: -25, s: 0.6, z: -5 }, { x: 80, y: 170, r: 25, s: 0.6, z: -5 },
    { x: 0, y: 200, r: -5, s: 0.55, z: -6 }, { x: -30, y: 195, r: -10, s: 0.55, z: -7 }, { x: 30, y: 195, r: 10, s: 0.55, z: -7 }, { x: -60, y: 190, r: -20, s: 0.55, z: -8 }, { x: 60, y: 190, r: 20, s: 0.55, z: -8 },
    { x: 0, y: 220, r: 0, s: 0.5, z: -9 }, { x: -40, y: 215, r: -15, s: 0.5, z: -10 }, { x: 40, y: 215, r: 15, s: 0.5, z: -10 }, { x: -80, y: 210, r: -25, s: 0.5, z: -11 }, { x: 80, y: 210, r: 25, s: 0.5, z: -11 },
    { x: 0, y: 240, r: 5, s: 0.45, z: -12 }, { x: -30, y: 235, r: -10, s: 0.45, z: -13 }, { x: 30, y: 235, r: 10, s: 0.45, z: -13 }, { x: -60, y: 230, r: -20, s: 0.45, z: -14 }, { x: 60, y: 230, r: 20, s: 0.45, z: -14 },
];


function App() {
    const [bouquet, setBouquet] = useState([]);
    const isBouquetFull = bouquet.length >= BOUQUET_SLOTS.length;
    const isBouquetEmpty = bouquet.length === 0;

    const handleAddFlower = (flowerId) => {
        if (isBouquetFull) return;
        const flowerData = FLOWERS_DATA.find(f => f.id === flowerId);
        if (flowerData) {
            setBouquet(prevBouquet => [...prevBouquet, flowerData]);
        }
    };

    const handleFillWithBabysBreath = () => {
        if (isBouquetFull) return;
        const slotsToFill = BOUQUET_SLOTS.length - bouquet.length;
        const fillerFlowers = Array(slotsToFill).fill(BABY_BREATH_DATA);
        setBouquet(prevBouquet => [...prevBouquet, ...fillerFlowers]);
    };

    const handleReset = () => setBouquet([]);
    
    const bouquetElements = useMemo(() => bouquet.map((flower, index) => {
        const slot = BOUQUET_SLOTS[index];
        if (!slot) return null;

        const isBreath = flower.id === 'babys-breath';
        const scale = isBreath ? slot.s * 0.8 : slot.s;
        const FlowerComponent = flower.component;

        const style = {
            transform: `translateX(${slot.x}px) translateY(-${slot.y}px) rotate(${slot.r}deg) scale(${scale})`,
            zIndex: slot.z,
        };

        return (
            <div key={`${flower.id}-${index}`} className="absolute bottom-5 left-1/2 origin-bottom" style={style}>
                <FlowerComponent />
            </div>
        );
    }), [bouquet]);


    return (
        <div className="bg-[#f3e8d8] font-['Inter',_sans-serif] min-h-screen">
            <div className="container mx-auto p-4 md:p-8">
                <header className="text-center mb-8">
                    <h1 className="font-['Pacifico',_cursive] text-5xl text-rose-500">Bouquet Builder</h1>
                    <p className="text-gray-600 mt-2">Click on a flower from the shelf to add it to your bouquet!</p>
                </header>

                <main className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1 bg-white/50 p-6 rounded-2xl shadow-lg border border-gray-200 flex flex-col">
                        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">Flower Shelf</h2>
                        <div className="shelf-scroll-area pr-2 max-h-[550px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#a06b3a] scrollbar-track-transparent">
                            <div className="space-y-12">
                                {FLOWERS_DATA.map(flower => {
                                    const FlowerComponent = flower.component;
                                    return (
                                        <div key={flower.id}>
                                            <div className="flex justify-center items-center flex-col">
                                                <div className="cursor-pointer transition-transform duration-200 ease-in-out hover:scale-110" onClick={() => handleAddFlower(flower.id)}>
                                                    <FlowerComponent />
                                                </div>
                                                <p className="mt-2 font-bold text-gray-600">{flower.name}</p>
                                            </div>
                                            <div className="bg-[#8b5a2b] h-5 rounded shadow-[0_4px_8px_rgba(0,0,0,0.3),_inset_0_2px_4px_rgba(255,255,255,0.2),_inset_0_-2px_4px_rgba(0,0,0,0.3)] [transform:perspective(100px)_rotateX(15deg)] mt-2"></div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 bg-white/50 p-6 rounded-2xl shadow-lg border border-gray-200 flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-700">Your Bouquet</h2>
                            <div className="flex gap-2">
                                {!isBouquetEmpty && (
                                    <button
                                        onClick={handleFillWithBabysBreath}
                                        disabled={isBouquetFull}
                                        className="relative border-none text-white px-6 py-3 rounded-lg font-bold cursor-pointer transition-transform ease-in-out duration-100 hover:-translate-y-0.5 active:translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 bg-sky-500 shadow-[0_4px_0_#0284c7] hover:shadow-[0_6px_0_#0284c7] active:shadow-[0_2px_0_#0284c7]"
                                    >
                                        Fill with Baby's Breath
                                    </button>
                                )}
                                <button
                                    onClick={handleReset}
                                    className="relative border-none text-white px-6 py-3 rounded-lg font-bold cursor-pointer transition-transform ease-in-out duration-100 hover:-translate-y-0.5 active:translate-y-0.5 bg-red-500 shadow-[0_4px_0_#c53030] hover:shadow-[0_6px_0_#c53030] active:shadow-[0_2px_0_#c53030]"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                        <div className="relative w-full flex-grow rounded-lg border-2 border-dashed border-gray-300 overflow-hidden bg-slate-200 bg-[radial-gradient(#d1d5db_1px,_transparent_1px)] [background-size:15px_15px] min-h-[400px]">
                            {isBouquetEmpty ? (
                                <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400 italic">Your bouquet is empty</p>
                            ) : (
                                <>
                                    <div className="absolute bottom-[-10px] left-1/2 w-20 h-[50px] bg-gradient-to-tr from-[#e6ccb2] to-[#ddb892] rounded-t-2xl shadow-[inset_0_2px_5px_rgba(0,0,0,0.2),_0_2px_4px_rgba(0,0,0,0.1)] z-20 border-b-[5px] border-[#b08968]" style={{ marginLeft: '-15px' }}>
                                        <div className="absolute bottom-[15px] left-1/2 -translate-x-1/2 w-[90px] h-5 bg-gradient-to-r from-red-300 to-red-500 rounded-md shadow-lg border border-red-700"></div>
                                    </div>
                                    {bouquetElements}
                                </>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;

