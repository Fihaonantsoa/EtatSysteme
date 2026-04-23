import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBatteryFull, FaDesktop, FaHdd, FaMicrochip } from 'react-icons/fa';
import { GrResources } from 'react-icons/gr';
const HOST = "localhost";

const SettingPage = () => {
    const [system, setSystem] = useState({});
    const [ressource, setRessource] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchSystem = async () => {
        try {
        const res = await axios.get(`http://${HOST}:5000`);
        setTimeout(() => {
            setLoading(false);
            setSystem({
                os: res.data.os.platform,
                device: res.data.system.sku,
                ip: res.data.network.filter((item) => item.iface.toLowerCase().includes("wi-fi"))[0].ip4,
                localisation: "non localiser"
            });
            console.log(system);
            setRessource([
                {
                    label: "CPU",
                    type: res.data.cpu.manufacturer + " " + res.data.cpu.brand,
                    capacite: res.data.cpu.cores,
                    unite: "Cores",
                    icone: <FaMicrochip size={18}/>
                },
                {
                    label: "RAM",
                    type: "",
                    capacite: res.data.mem.total,
                    unite: "GB",
                    icone: <FaMicrochip size={18}/>
                },
                {
                    label: "Disque",
                    type: res.data.disk[0].type,
                    capacite: res.data.disk[0].size,
                    unite: "GB",
                    icone: <FaHdd size={18} />
                },
                {
                    label: res.data.battery.model,
                    type: res.data.battery.type,
                    capacite: res.data.battery.percent + " %",
                    unite: res.data.battery.capacityUnit,
                    icone: <FaBatteryFull size={18}/>
                },
            ])
        }, 500)
        } catch (err) {
            console.error(err);
            setSystem({ error: 'Impossible de récupérer les infos' });
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSystem();
        return
    }, []);

    return <div className="w-full p-4 mx-auto h-full">
        <div className="mx-auto p6 w-full max-w-6xl rounded h-full">
            <div className="flex p-2">
                <button className="px-4 py-2 text-gray-700 hover:text-white rounded bg-green-400 hover:bg-green-500 transition">
                    Info du Systeme
                </button>
            </div>
            <div className="flex p-2 bg-transparent rounded">
                <pre className="w-full h-full">
                    {loading && 
                        <div className='flex justify-left items-center'>
                            <div className="flex items-center justify-center max-w-10 mr-3">
                                <div className="w-5 h-5 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                            </div>
                            Chargement des donnée ...
                        </div>
                    }
                    {!loading && 
                        <div className="space-y-10">
                            <div>
                                <FaDesktop size={20} className='mb-3'/>
                                <ul>
                                    <li>Systeme d'exploitation : {system.os}</li>   
                                    <li>Adresse IP : {system.ip === ""? "non connecter" : system.ip}</li>
                                    <li>Device : {system.device}</li>  
                                    <li>Localisation : {system.localisation}</li>                   
                                </ul>
                            </div>
                            <div className='my-3'><GrResources size={20} className='mb-3'/></div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {ressource.map((res) => 
                                    <div key={res.type}>
                                        <div className='flex items-center ml-2 justify-start'>
                                            <div className='mr-3'>{res.icone}</div>
                                            <div>{res.label} {res.type} {res.capacite} {res.unite}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    }
                </pre>
            </div>
            <div className="flex p-2">
                <button className="px-4 py-2 text-gray-700 hover:text-white rounded bg-green-400 hover:bg-green-500 transition">
                    Enregister
                </button>
            </div>
        </div>
    </div>
}

export default SettingPage;