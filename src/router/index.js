import AddEmp from '@/views/AddEmp.vue'
import EditEmp from '@/views/EditEmp.vue'
import Home from '@/views/Home.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/',
      name:'Home',
      component:Home
    },
    {
      path:'/add',
      name:'Add',
      component:AddEmp
    },
    {
      path:'/edit/:id',
      name:'Edit',
      component:EditEmp
    }
  ],
})

export default router
