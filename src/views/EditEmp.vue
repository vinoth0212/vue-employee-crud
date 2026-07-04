<template>
    <div class="flex justify-center gap-10 mt-20">
    <input type="text" placeholder="Enter Name" class="border p-1 w-80" v-model="employee.name">
    <input type="text" placeholder="Enter Role" class="border p-1 w-80" v-model="employee.role">
    <input type="number" placeholder="Enter Salary" class="border p-1 w-80" v-model="employee.salary">
    </div>
    <div class="flex justify-center mt-10">
    <button @click="updateEmp" class="bg-green-700 px-5 text-xl text-white font-bold py-2 rounded-xl hover:text-green-200">Update</button>
    </div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

    const route = useRoute()
    const router = useRouter()
    const employee = ref({
        name:'',
        role:'',
        salary:null
    })

    const getEmployee = async()=>{
        const response = await axios.get(`http://localhost:3000/employees/${route.params.id}`)
        employee.value=response.data
    }

    onMounted(()=>{
        getEmployee()
    })

    const updateEmp = async()=>{
        await axios.put(`http://localhost:3000/employees/${route.params.id}`,employee.value)
        alert("Employee Updated Successfully")
        router.push('/')
    }
</script>