import React, { use } from 'react';
import { Bar, BarChart, XAxis } from 'recharts';

const MarksChart = ({ marksPromise }) => {
    const marksDataRes = use(marksPromise);
    const marksData = marksDataRes.data

    // data processing for the chart
    const marksChartData = marksData.map(studentData => {
        const student = {
            id: studentData.id,
            name: studentData.name,
            physics: studentData.Physics,
            chemistry: studentData.Chemistry,
            math: studentData.Math
        }
        const avg = (student.physics + student.chemistry + student.math / 3);
        student.avg = avg;
        return student;
    })

    console.log(marksChartData);

    return (
        <div className='flex justify-center mt-10'>
            <BarChart width={500} height={300} data={marksChartData}>
                <XAxis dataKey={"name"}></XAxis>
            <Bar dataKey="avg" fill='green'></Bar>
            <Bar dataKey="chemistry" fill='blue'></Bar>
            </BarChart>
        </div>
    );
};

export default MarksChart;