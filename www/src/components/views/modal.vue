   <!-- template for the modal component -->
<template>
   <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-container">
               
                <form class="form-horizontal" >
                        <fieldset>
                          <legend>新規登録</legend>
                          <div class="form-group">
                            <label for="inputTitle" class="col-md-2 control-label">名前</label>
                            <div class="col-md-10">
                              <input type="text" v-model="edit.Name" class="form-control" id="Name" placeholder="名前">
                            </div>
                          </div>
                          <div class="form-group">
                            <label for="inputSummary" class="col-md-2 control-label">性別</label>
                            <div class="col-md-10">
                                <label class="checkbox-inline"><input type="radio" v-model="edit.Sex" name ="Sex" value="male">男性</label>
                                <label class="checkbox-inline"><input type="radio" v-model="edit.Sex" name ="Sex" value="female">女性</label>
                            </div>
                          </div>
                          <div class="form-group">
                            <label for="inputIsbn" class="col-md-2 control-label">都道府県</label>
                            <div class="col-md-10">
                                    <select class="form-control" v-model="edit.Pref" id="Pref" name="Pref">
                                            <option v-for="option in options" v-bind:value="option.value">
                                                    {{ option.text }}
                                        　　　</option>
                                    </select>
                            </div>
                            
                          </div>
                          <div class="form-group">
                            <label for="inputRelease" class="col-md-2 control-label">掲示板ジャンル</label>
                            <div class="col-md-10">
                                    <select class="form-control" v-model="edit.Genre" id="Genre" name="Genre">
                                            <option v-for="option in bbs_options" v-bind:value="option.value">
                                                    {{ option.text }}
                                        　　　</option>
                                    </select>
                            </div>
                          </div>
                          <div class="form-group">
                                <label for="birth" class="control-label col-md-3">生年月日</label>
                                <p>
                                <div class="col-sm-8">
                                        <select class="form-control" v-model="edit.BirthYear" id="BirthYear" name="BirthYear">
                                                <option v-for="option in year_options" v-bind:value="option.value">
                                                        {{ option.text }}
                                            　　　</option>
                                        </select>年
                                        <select class="form-control" v-model="edit.BirthMonth" id="BirthMonth" name="BirthMonth">
                                                <option v-for="option in month_options" v-bind:value="option.value">
                                                        {{ option.text }}
                                            　　　</option>
                                          </select>月
                                          <select class="form-control" v-model="edit.BirthDay" id="BirthDay" name="BirthDay">
                                                <option v-for="option in day_options" v-bind:value="option.value">
                                                        {{ option.text }}
                                            　　　</option>
                                          </select>日
                                </div>
                         </div>
                          <div class="form-group">
                            <div class="col-md-10 col-md-offset-2">


                                    <button
                                    @click="formSubmit"
                                    :disabled="isValid == false"
                                    type="submit" class="btn btn-primary center-block">Submit</button>
                             
                            </div>
                          </div>
                        </fieldset>
                      </form>
           
          </div>
        </div>
      </div>
    </transition>   
</template>
<style>
.modal-mask {
    position: fixed;
    z-index: 9998;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, .5);
    display: table;
    transition: opacity .3s ease;
}

.modal-wrapper {
    display: table-cell;
    vertical-align: middle;
}

.modal-container {
    width: 300px;
    margin: 0px auto;
    padding: 20px 30px;
    background-color: #fff;
    border-radius: 2px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
    transition: all .3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.modal-header h3 {
    margin-top: 0;
    color: #42b983;
}

.modal-body {
    margin: 20px 0;
}

.modal-default-button {
    float: right;
}

/*
 * The following styles are auto-applied to elements with
 * transition="modal" when their visibility is toggled
 * by Vue.js.
 *
 * You can easily play with the modal transition by editing
 * these styles.
 */

.modal-enter {
    opacity: 0;
}

.modal-leave-active {
    opacity: 0;
}

.modal-enter .modal-container,
.modal-leave-active .modal-container {
    -webkit-transform: scale(1.1);
    transform: scale(1.1);
}


</style>

<script>
   export default {
           data: function(){
            return { 
                edit: {
                Name  : "",
                Sex: "",
                Pref   : "",
                Genre: "",
                BirthYear: "",
                BirthMonth: "",
                BirthDay: ""
                },
                options:PREFECT,
                bbs_options:BBS,
                year_options:BYEAR,
                month_options:BMONTH,
                day_options:BDAY,
                isValid:true   
            }
        },
     methods: {
                close: function () {
                    this.$emit('close');
                },
                formSubmit:function(event) {
                    event.preventDefault();
                    let params = new URLSearchParams();
                    //params.append('text', 'テストだよー');
                    console.log(API_URL)
                    //console.log(JSON.stringify(this.edit));
                    let isfill = true;
                    for( var key in this.edit){
                        if(!this.edit[key]){
                            isfill = false;          
                        }else{
                            params.append(key,this.edit[key]);
                        }
                    }
                    if(isfill){
                    this.edit["Comment"]= 'よろしくお願いします'
                    this.edit["D"]= 0
                    axios.post(API_URL+'ApUserRegist.php', params)
                        .then(res => {
                            this.sending = false
                            console.log(res.status, res.statusText, res.data)
                            // => 200, "OK", { message: "You just sent the data!" }
                            localStorage.setItem(USERID,res.data.MemberId);
                            this.close();

                        })
                        .catch(error => {
                            this.sending = false
                            throw error
                        })
                    }else{
                        window.alert("すべての項目をセットしてください");
                        //this.close();
                        
                    }
                }
            }
   }
    
</script>