<template>
    <table class=" w-200 border border-collapse m-10 text-center font-bold">
        <tr>
            
            <th class="border p-2">NAME</th>
            <th class="border p-2">ROLE</th>
            <th class="border p-2">SALARY</th>
            <th class="border p-2">ACTION</th>
        </tr>
        <tr v-for="emp in employee" :key="emp.id">
            
            <td class="border p-2">{{ emp.name }}</td>
            <td class="border p-2">{{ emp.role }}</td>
            <td class="border p-2">{{ emp.salary }}</td>
            
            <td class="border p-2 flex justify-center gap-5">
                <router-link :to="`/edit/${emp.id}`" class="bg-green-500 p-2 text-white font-bold rounded-sm">
                    <button>Edit</button>
                </router-link>
                <button @click="deleteEmp(emp.id)" class="bg-red-500 p-2 text-white font-bold rounded-sm hover:">Delete</button>
            </td>
         
        </tr>
    </table>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';

    const employee = ref([])

    const getEmp = async()=>{
        const response = await axios.get('http://localhost:3000/employees')
        employee.value = response.data
    }

    onMounted(()=>{
        getEmp()
    })

    const deleteEmp = async(id) =>{
       await axios.delete(`http://localhost:3000/employees/${id}`)
    }
</script>