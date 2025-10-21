import React, { useState } from 'react';
import DataAnalyzer from '../DataAnalyzer';
import SimpleChart from '../SimpleChart';

const Week5Live = () => {
    // State to hold analysis results and raw data
    const [analysisData, setAnalysisData] = useState(null);
    const [rawData, setRawData] = useState(null);

    // Callback function to receive data from DataAnalyzer
    const handleAnalysisComplete = (results, dataset) => {
        setAnalysisData(results);
        setRawData(dataset);
    };

    return (
        <div className="space-y-6 p-4">
            <h1 className="text-3xl font-bold text-gray-800">Week 5 Live Demo</h1>
            <p className="text-gray-600">Analyze data and visualize it with charts</p>
            
            {/* DataAnalyzer with callback prop */}
            <DataAnalyzer onAnalysisComplete={handleAnalysisComplete} />
            
            {/* SimpleChart receives data as props */}
            <SimpleChart analysisData={analysisData} rawData={rawData} />
        </div>
    );
}

export default Week5Live;