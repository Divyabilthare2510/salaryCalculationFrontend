import { useEffect, useState } from "react";
import Spinner from "../component/Spinner";
import axiosInstance from "../networking/axiosconfig";
import Navbar from './Navbar';
import { Settings, Plus ,Edit} from 'lucide-react';

const LeaveTypeList = () => {
    const [leaveTypeList, setLeaveTypeList] = useState([]);
    const [loading, setLoading] = useState(true);
    const genralSettingUrl = `/api/setting/`;

    useEffect(() => {
        axiosInstance.get(genralSettingUrl)
            .then((res) => {
                if (res.data && Array.isArray(res.data.data)) {
                    setLeaveTypeList(res.data.data);
                } else {
                    console.error('Invalid data format');
                }
            })
            .catch((error) => console.error('Error fetching data:', error))
            .finally(() => setLoading(false));
    }, []);



    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navbar />

            <div className="max-w-7xl mx-auto p-6">
                <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl shadow-2xl p-8 mb-6 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                                <Settings size={32} />
                            </div>
                            <div>
                                <h1 className="text-3xl md:text-4xl font-bold mb-2">Genral Setting List</h1>
                                <h2 className="text-xs md:text-sm ml-1 font-inter ">Welcome to the Genral Setting List.</h2>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="w-full  h-full ">
                    <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden lg:mt-8 mt-6 ml-1">
                        <thead className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl shadow-2xl p-8 mb-6 text-white">
                            <tr>
                                <th className="py-3 px-4 text-sm font-inter text-left font-semibold text-white">S.No.</th>
                                <th className="py-3 px-4 text-sm font-inter text-left font-semibold text-white">Title</th>
                                <th className="py-3 px-4 text-sm font-inter text-left font-semibold text-white">key</th>
                                <th className="py-3 px-4 text-sm font-inter text-left font-semibold text-white">Value</th>

                                <th className="py-3 px-4 text-sm font-inter font-semibold text-white">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="3" className="text-center py-12">
                                        <Spinner size={30} color="#3498db" loading={loading} />
                                    </td>
                                </tr>
                            ) : leaveTypeList.length > 0 ? (
                                leaveTypeList.map((element, index) => (
                                    <tr key={element.leave_type_id_PK} className="border-b hover:bg-gray-50 text-center">
                                        <td className="px-4 py-4 text-left text-sm font-inter">{index + 1}</td>
                                        <td className="px-4 py-4 text-left text-sm font-inter">{element.title}</td>
                                        <td className="px-4 py-4 text-left text-sm font-inter">{element.key}</td>
                                        <td className="px-4 py-4 text-left text-sm font-inter">{element.value}</td>
                                        <td className="px-4 py-4 whitespace-nowrap">
                                        <button
                                            // onClick={() => handleOpenProfileModal(emp.id)}
                                            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 hover:shadow-sm transition-all duration-200 text-xs font-semibold border border-purple-200"
                                        >
                                            <Edit size={12} />
                                            Edit Setting
                                        </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="text-center py-6 text-gray-500 font-inter">No departments found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default LeaveTypeList;