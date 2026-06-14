<template>

<div>
<myheader title="GoogleWallet決済"></myheader>

<!--　独自headerここまで　-->

<div class="paycontent">
   <img src="img/common/buy.png" usemap="#ImageMap" width="100%" />
   <map name="ImageMap">
   <area v-for="question in quiz" 
          :shape="question.shape" 
          :coords="question.coords"
          @click="selectMenu(question.answer)"/>
 </map>
</div>
<myfooter pattern="normal"><myfooter>
</div>
</template>
<style>
.paycontent{
  position:absolute;
  height: 100%;
  width: 100%;
  top:60px;
}
.buyitem{
 position: relative;
 }

</style>
<script>
import axios from 'axios'

export default{
data:function(){
    return{
      quiz:  []
    }
  },
methods: {
   createCoord:function(){
      //console.log(this.quiz.question);
      var scale = window.innerWidth/750;
      var questions =  [
        {
          coords:"8,17,745,128",
          shape:"rect",
          answer: "480"
        },
         {
          coords:"7,178,741,276",
          shape:"rect",
          answer: "960"
        },
         {
          coords:"6,323,744,426",
          shape:"rect",
          answer: "3000"
        },
         {
          coords:"5,473,741,577",
          shape:"rect",
          answer: "5000"
        },
         {
          coords:"6,627,744,726",
          shape:"rect",
          answer: "9800"
        },
          {
          coords:"9,770,745,864",
          shape:"rect",
          answer: "19800"
        }
        ];
        for (var i=0;i<questions.length;i++){
          var coods = questions[i].coords.split(',');
          var coods2 = coods[0]*scale +","+coods[1]*scale+","+coods[2]*scale+","+coods[3]*scale;
          questions[i].coords = coods2;
        }
        this.quiz=questions;
    },
    selectMenu: function(price){
    var userid =  localStorage.getItem(USERID);
    if (userid != "" && typeof(store) !== 'undefined') {
     store.order("app01_"+price+"_item",{"developerPayload":userid});
    }else{
      alert(price+"お使いの端末で課金はできません");
    }
    },
  getPriceData:function(){
    //http://poseidontown.sakura.ne.jp/sns/PointPrice.json
     axios.get(API_URL + 'PointPrice.json', {
                  headers: { 'Access-Control-Allow-Origin': '*' }
                }).then((response) => {
                     var i =0;
                  var _resstr = response.data.replace(/\r?\n/g, "");
                  _resstr = _resstr.replace(',]',']');
                  _resstr = '{"data":' + _resstr +'}';
                  var _data = JSON.parse(_resstr).data;
                  //this.prices = response.data;
                   for(var key in _data){
                    
                     var values = _data[key]
                    for(var key2 in values){
                      if(key2.indexOf('Price')>=0){
                         // console.log(values[key2])
                          this.prices[i].price=  values[key2]
                      }
                      if(key2.indexOf('POINT')>=0){
                         //console.log(values[key2])
                          this.prices[i].coin=  values[key2]
                      }
                    }

                     this.prices[i].sp =  this.prices[i].coin - Math.floor(this.prices[i].price/10);
                     this.prices[i].price = ('SSSSSS'+this.prices[i].price).slice(-6);
                     this.prices[i].coin = ('SSSS'+this.prices[i].coin).slice(-4);
                     this.prices[i].sp = ('SSS'+this.prices[i].sp).slice(-3);
                    i++;
                   }
                });  
  }

},
mounted: function() {
     // this.getPriceData();
     this.createCoord();
}

}
</script>