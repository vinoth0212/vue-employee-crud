<template>
    <div class="flex justify-center gap-10 mt-20">
    <input type="text" placeholder="Enter Name" class="border p-1 w-80" v-model="employee.name">
    <input type="text" placeholder="Enter Role" class="border p-1 w-80" v-model="employee.role">
    <input type="number" placeholder="Enter Salary" class="border p-1 w-80" v-model="employee.salary">
    </div>
    <div class="flex justify-center mt-10">
    <button @click="addEmp" class="bg-green-700 px-5 text-xl text-white font-bold py-2 rounded-xl hover:text-green-200">Add</button>
    </div>
</template>

<script setup>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

    const route = useRouter()
    const employee = ref({
        name:'',
        role:'',
        salary:null
    })

    const addEmp = async()=>{
        await axios.post('http://localhost:3000/employees',employee.value)
        alert('Employee added successfully')
        route.push('/')
    }
</script>