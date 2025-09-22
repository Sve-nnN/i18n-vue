<script >
import {MachineAssembler} from "../service/machine.assembler.js";
import axios from "axios";

export default{
  name:"consumeApi.component",
  data(){
    return{
      info:null,
      isLoading:false,
    }
  },
  methods:{
    InvokeApi(){
      axios
          .get("https://pinballmap.com/api/v1/machines.json\n")
          .then(response => {
            this.isLoading = true;
        console.log(response);
        this.info = MachineAssembler.toEntityFromResponse(response)
      })
          .finally(()=>{
            this.isLoading = false;
          })
    }
  }
}


</script>

<template>
Consume la api
  {{ $t('hello') }}
  <pv-button @click="InvokeApi">Invoke Api</pv-button>

  <div v-if="info">
these are my machines:
    <pv-card v-for="infor in info">
      <template #title>{{infor.name}}</template>
      <template #subtitle>{{infor.id}}</template>
      <div style="width: 15px; height: 15px; border-radius: 50%; background-color: red"></div>
    </pv-card>
  </div>
</template>

<style scoped>

</style>