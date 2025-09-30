import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  {
    "id": 1,
    "name": "Ayaan",
    "Physics": 85,
    "Chemistry": 78,
    "Math": 92
  },
  {
    "id": 2,
    "name": "Riya",
    "Physics": 90,
    "Chemistry": 88,
    "Math": 95
  },
  {
    "id": 3,
    "name": "Kabir",
    "Physics": 76,
    "Chemistry": 69,
    "Math": 80
  },
  {
    "id": 4,
    "name": "Sana",
    "Physics": 89,
    "Chemistry": 92,
    "Math": 85
  },
  {
    "id": 5,
    "name": "Dev",
    "Physics": 70,
    "Chemistry": 75,
    "Math": 78
  },
  {
    "id": 6,
    "name": "Meera",
    "Physics": 95,
    "Chemistry": 91,
    "Math": 98
  },
  {
    "id": 7,
    "name": "Arjun",
    "Physics": 82,
    "Chemistry": 79,
    "Math": 88
  },
  {
    "id": 8,
    "name": "Zara",
    "Physics": 88,
    "Chemistry": 85,
    "Math": 90
  },
  {
    "id": 9,
    "name": "Yash",
    "Physics": 60,
    "Chemistry": 65,
    "Math": 72
  },
  {
    "id": 10,
    "name": "Ananya",
    "Physics": 92,
    "Chemistry": 94,
    "Math": 96
  }
]


const ResultCharts = () => {
    return (
        <div className='flex justify-center mt-10'>
            <LineChart width={500} height={500} data={resultData}>
                <Line dataKey={"Math"}></Line>
                <Line dataKey={"Physics"} stroke='purple'></Line>
                <XAxis dataKey={"name"}></XAxis>
                <YAxis></YAxis>
            </LineChart>
        </div>
    );
};

export default ResultCharts;