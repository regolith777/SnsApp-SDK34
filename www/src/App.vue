<template>
  <div>
    <mystart v-if="showModal" @close="showModal = false" ></mystart>
    <mymodal2 v-if="showModal2" @close="showModal2 = false" pattern="touroku"></mymodal2>
    <router-view></router-view>
    <div  v-if="showLoading" class="container">
	  <button class="btn btn-lg btn-warning"><span class="glyphicon glyphicon-refresh glyphicon-refresh-animate"></span></button>
    </div>
  </div>
</template>

<script>
import eventHub from './vue/eventhub/index'
 export default {
   mounted: function () {
            eventHub.$on('closeConfirm', this.startRegist)
            var self = this;
            
            //localStorage.setItem(USERID,'1710284890');
            this.userId = localStorage.getItem(USERID)||"";
            
            if(!this.userId){//} || this.userId == '1710284890'){
              self.showModal = true;
            
              //localStorage.setItem(USERID,'1710284890');
            
            }
        },
  data: function(){
            return { 
          userId:null,
          showLoading:false,
          showModal: false,
          showModal2: false
            }
  },
  methods: {
    startRegist: function(event) {
        this.showModal2 = true;
    }

  }

 }
</script>

<style>
.glyphicon-refresh-animate {
    -animation: spin .7s infinite linear;
    -webkit-animation: spin2 .7s infinite linear;
}

@-webkit-keyframes spin2 {
    from { -webkit-transform: rotate(0deg);}
    to { -webkit-transform: rotate(360deg);}
}

@keyframes spin {
    from { transform: scale(1) rotate(0deg);}
    to { transform: scale(1) rotate(360deg);}
}
</style>
