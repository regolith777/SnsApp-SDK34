<template>

<div>
<modaldetail v-if="showModal" @close="showModal = false"></modaldetail>
<myheader title="詳細検索"></myheader>

<!--　独自headerここまで　-->

<div class="row">

  <div v-for="item in results" class="col-xs-3" style="display: inline;">
    <a v-bind:href="'#/chara_profile/?q=' + item.MemberId  + '&Pref=' + item.Pref +'&Photo=' + item.Photo" >
    <figure style="display: inline-block;">
      <img width="80" height="80" align="center" v-bind:src='item.Photo' style="display: block;">
    <figcaption style="display: inline;">{{item.Pref}}({{ item.Age }}才)</figcaption>
    </figure>
    </a>
  </div>

</div>

<myfooter pattern="photosearch"><myfooter>

</div>
</template>
<style>
figure figcaption {
  font-weight:bold; 
  background-color: black;
  color: white;
}
</style>

<script>
import axios from 'axios'
import eventHub from '../../vue/eventhub/index'
import Dialog from './modalsearch.vue'
import snsapi from "../../vue/api/snsapi";
export default {
 data:function(){
              return{
                showModal:true,
                page:1,
                param:{},
                results:[]
              }
            },
    methods:{
        handleScroll (event) {  
                var target = document.getElementById("contentsArea");
                var html = window.document.documentElement;
                var body = window.document.body;
                // スクロールの現在位置 + 親（.item-container）の高さ >= スクロール内のコンテンツの高さ
              //if ((event.target.scrollTop + event.target.offsetHeight) >= event.target.scrollHeight) 
              if((window.scrollY+html.clientHeight) >= body.scrollHeight){
                console.log(window.scrollY);
                this.page++;
                this.getDetailList();
              }
        },
        getDetailList: function () {
        snsapi.getDetailSearch(localStorage.getItem(USERID),this.param ,this.page).then(response=>{
          
          if (response  && response.length > 0) {
                  if(this.page == 1){
                   this.results = response;  
                  }else{
                  this.results = this.results.concat(response);
                  }
          }
        }).catch(err=>{
          if(this.page == 1){
            navigator.notification.alert(err,function(){},"");
          }
        })
        }
    },
    mounted: function () {
           window.addEventListener('scroll', this.handleScroll);
            },
    created: function () {
      if(backUrl == '/chara_profile/'){
        this.showModal = false;
        this.param = detailParam ;
        this.getDetailList();
      }
　　　// ※メソッドの登録。実際に呼ばれるのは以下のmethods内
      eventHub.$on('closeForm', mess=>{
          if(mess == "close"){
            this.showModal=false;
            let _this = this;
            setTimeout(function(){
             
            window.history.length > 1
            ? _this.$router.go(-1)
            : _this.$router.push('/')
            },500);
            
          }else{
             
            detailParam  = mess;
            this.param = mess;
            this.page = 1
            this.getDetailList();
          }
          //alert(JSON.stringify(mess));

      })
      eventHub.$on('openForm', mess=>{
         this.showModal = true;
      })
    },
     beforeEnter: (to, from, next) => {
       // console.log(to+from+next);
       
        next();
      },
    beforeDestroy:function(){
          window.removeEventListener('scroll', this.handleScroll);
    },
    components: {
    // <my-component> は親テンプレートでのみ有効になります
    'modaldetail': Dialog
    }
    
}
</script>


