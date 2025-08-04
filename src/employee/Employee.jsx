import React from 'react'
import { useState } from 'react'
export default function Employee() {
     
    const [employees,setEmployees] = useState([{
   
    'name':'nihitha',
    'salary':200
  },
{
  
  'name':'narreddy',
  'salary':1400
}]);

  return (
    <div>
        <h1>Employee Details</h1>
  <table border="1" cellPadding="8" cellSpacing="0">
    <thead>
      <tr>
        <th>Name</th>
        <th>Salary</th>
      </tr>
    </thead>
    <tbody>
      {employees.map((emp, index) => (
        <tr key={index}>
          <td>{emp.name}</td>
          <td>{emp.salary}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  )
}
