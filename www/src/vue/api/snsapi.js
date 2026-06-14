import axios from 'axios'
var axiosRetry = require('axios-retry')
import eventHub from '../../vue/eventhub/index'
axiosRetry(axios, {
    retries: 3,
    delay: function (retryCount) {
      console.log("retry="+retryCount)
      return 1000
    }
  });
axios.interceptors.request.use(function (config) {
    if (typeof config.params === 'undefined') {
        config.params = {};
    }
    if (typeof config.params === 'object') {
        if (typeof URLSearchParams === 'function' && config.params instanceof URLSearchParams)
            config.params.append('_', Date.now());
        else
            config.params._ = Date.now();
    }

    return config;
});


// 通信成功の処理
const apiSuccess = (response) => {
    if (response.data.Status === true) {
        return Promise.resolve(response.data)
    } else {
        if (response.data.Message != ""){
            if (response.data.Message.indexOf("未登録のユーザー") != -1){
                    localStorage.setItem(USERID,"");//USERIDをクリア
                    response.data.Message="規定により利用できません";
                    navigator.notification.alert(response.data.Message, function () {
                    var sApp = startApp.set({ /* params */
                        "action": "ACTION_DELETE",
                        "delurl": "online.twopeace.talkrainbow",
                        "intentstart": "startActivity"
                    }, { /* extras */
                        "EXTRA_STREAM": "extraValue1",
                        "extraKey2": "extraValue2"
                    });
                    sApp.start(function () { /* success */
                        console.log("OK");
                    }, function (error) { /* fail */
                        alert(error);
                    });
                },"");
            }else{
              navigator.notification.alert(response.data.Message, function () { }, "");
            }
        }
        return Promise.reject(response.data.Message)
    }
}
//配列が返ってくるもの
const apiSuccess2 = (response) => {
    if(response.data.Message){
        return Promise.reject(response.data.Message)
    }else{
        return Promise.resolve(response.data)
    }
}
const apiSuccess3 = (response) => {
    if (response.Status === true) {
        navigator.notification.alert(response.Message, function () { }, "");
        //return Promise.resolve(response.data)
    } else {
        return Promise.reject(JSON.stringify(response))
    }
}
const apiError3 = (error) => navigator.notification.alert(error, function () { }, "エラー");

// 通信失敗の処理
const apiError = (error) => Promise.reject(error.message || error || 'ERROR')


const sendKakinData=(item) =>{
    const SendTbl={"480_item":"t6x6gt",
    "960_item":"jcpj06",
    "3000_item":"srhh8w",
    "5000_item":"64p5iy",
    "9800_item":"9p1txv",
    "19800_item":"pehmrh"
} 
    //var item = receipt.id;
    var adjustEvent = new AdjustEvent(SendTbl[item]);
    Adjust.trackEvent(adjustEvent);
    //console.log(SendTbl[item])
} 
const postBuyItem = (sig, receipt) => {
    var params = new URLSearchParams();
    //var params = new FormData();
    params.append("UserId", localStorage.getItem(USERID));
    var ntoken = localStorage.getItem('saveToken');
    if (ntoken) {
        params.append("Token", ntoken);
    }
    params.append("Receipt", receipt);
    params.append("Sig", sig);
    params.append("D", 1);
    //alert(receipt)
    return axios.post(API_URL + "ApBuy.php", params).then(apiSuccess).catch(apiError)
   
}

var timer=setInterval(function(){
if (typeof (store) !== 'undefined') {
store.when("480 coins").approved(function (order) {
    //alert(JSON.stringify(order));
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("480_item")
});
store.when("960 coins").approved(function (order) {
    //alert(JSON.stringify(order));
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("960_item")
});
store.when("3000 coins").approved(function (order) {
    //alert(JSON.stringify(order));
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("3000_item")
    });
store.when("5000 coins").approved(function (order) {
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("5000_item")
    });
store.when("9800 coins").approved(function (order) {
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("9800_item")
    });
store.when("19800 coins").approved(function (order) {
    order.finish();
    postBuyItem(order.transaction.signature, order.transaction.receipt).then(apiSuccess3).catch(apiError3);
    sendKakinData("19800_item")
    });
    //alert("store buy")
    clearInterval(timer);
}
},300);
export default {
    //写真開封
    openPhoto:(userid,recid)=>{
        let params = new URLSearchParams();
        params.append("UserId", userid);
        params.append("RecId", recid);
        params.append("D", 1);
    return axios.post(API_URL + "ApPhotoOpen.php", params).then(apiSuccess).catch(apiError)
    },
    //問い合わせ
   postInquiry: (userid, subject, comment) => {

                let params = new URLSearchParams();
                params.append("UserId", userid);
                params.append("Subject", subject);
                params.append("Comment", comment);
                params.append("D", "1");
                return axios.post(API_URL + "ApInquiry.php", params).then(apiSuccess).catch(apiError)
    },
     getInfo: (userid) => {
         let params = {
             UserId: userid,
             D: 1
         }
         return axios.get(API_URL + "ApInfoList.php", {
             params
         }).then(apiSuccess2).catch(apiError)
     },
    //コメント数などを取得
    getAlert:(userid)=>{
        //
        let params = {
            UserId: userid,
            D: 1
        }
        return axios.get(API_URL + "ApAlert.php",{params}).then(apiSuccess).catch(apiError)
    },
    selectPhoto:(userid,memberid=null)=>{

            var _this =this;
            function resOnError(error) {
                eventHub.$emit("sendPhoto", "error");
            }
            function uploadPhoto(imageuri){
                 //window.resolveLocalFileSystemURL(imageuri, resolveOnSuccess, resOnError);
                 window.requestFileSystem(LocalFileSystem.PERSISTENT, 0, function (fs) {
                    console.log('file system open: ' + fs.name);
                    fs.root.getFile(imageuri, { create: true, exclusive: false }, resolveOnSuccess, function (err) { console.error('error getting file! ' + err); });
                }, function (err) { console.error('error getting persistent fs! ' + err); });
            }
         function resolveOnSuccess(entry) {
                 entry.file(function (file) {
                    
                     var reader = new FileReader();
                     reader.onloadend = function (evt) {
                         var formData = new FormData();
                         formData.append("file", new Blob([evt.target.result], {
                             "type": file.type
                         }), "uesrfile.jpg");
                         upload(formData,userid,memberid);
                     };
                     reader.readAsArrayBuffer(file);
                   
                 }, resOnError);
             }
             function upload(formData,userId,memberId){
              formData.append('UserId', userId)
              if (memberId) {
                  formData.append('MemberId', memberId)
              }
              let config = {
                  headers: {
                      "Access-Control-Allow-Origin": "*",
                      'content-type': 'multipart/form-data'
                  }
              }
              // alert('photo send');
              //axios.post(API_URL + "ApUpload.php", formData, config).then(response=>{
              axios.post("http://192.168.11.6/upload.php", formData, config).then(response => {
                  eventHub.$emit("sendPhoto", "ok");
                  // alert('photo sended');
              }
              ).catch(apiError)
            }
            
            var win = function (r) {
                console.log("Code = " + r.responseCode);
                console.log("Response = " + r.response);
                console.log("Sent = " + r.bytesSent);
                eventHub.$emit("sendPhoto" ,"ok");
                var obj = JSON.parse(r.response);
                //alert(obj.Message);
                if (obj.Message != ""){
                    navigator.notification.alert(obj.Message,null);
                }
            };

            var fail = function (error) {
                //alert('error!' + error.code + '\n' + error.source + '\n' + error.target);
                navigator.notification.alert("写真を再アップしてください。",null);
            };
            function uploadPhoto2(fileURL) {
                /*
                var options = new FileUploadOptions();
                options.fileKey = "file";
                options.fileName = fileURL.substr(fileURL.lastIndexOf('/') + 1);
                options.mimeType = "image/jpeg";
                //if (options.fileName.indexOf("jpg") == -1){
                     options.fileName = "uesrfile.jpg";
                //}
                //options.mimeType = "text/plain";
                //options.mimeType =  "image/jpeg",
                //alert(options.fileName);
                //var params = {};
                //params.UserId = userid;
                //if(memberid){
                //params.MemberId = memberid;
                //}
                //options.headers = {
                //    'content-type': 'multipart/form-data'
                //};
                */
                let params = {
                    UserId: userid
                };
                if(memberid){
                 params.MemberId = memberid;
                }
                var options = {
                    fileKey: "file",
                    fileName: "uesrfile.jpg",
                    chunkedMode: false,
                    mimeType: "image/jpg",
                    params:params,
                    trustAllHosts: true
                };
               
                //options.headers = headers;
                
                var ft = new FileTransfer();
                if(window.plugins.toast){
                    window.plugins.toast.show('写真アップロード中...', 'long', 'center', function(a){console.log('toast success: ' + a)}, function(b){alert('toast error: ' + b)});
                }
                ft.upload(fileURL, encodeURI(API_URL + "ApUpload.php"), win, fail, options);
                //ft.upload(fileURL, encodeURI("http://192.168.11.6/upload.php"), win, fail, options);
            }
         function onConfirm(button) {
          
        　　if(button < 3){
             // Camera.PictureSourceType.CAMERA
             // Camera.PictureSourceType.SAVEDPHOTOALBUM
            var type = button == 1 ? navigator.camera.PictureSourceType.CAMERA : navigator.camera.PictureSourceType.PHOTOLIBRARY;
            navigator.camera.getPicture(uploadPhoto2,
                function (message) { alert('get picture failed'); },
                {
                    quality: 50,
                    destinationType: navigator.camera.DestinationType.FILE_URI,
                    sourceType: type

                }
            );
            }else{
              //alert('選択されたボタン ' + button);
            }

        }
        navigator.notification.confirm(
            '選択してください', // message
            onConfirm.bind(this),            // callback to invoke with index of button pressed
            '画像送信',           // title
            ['カメラから', '写真から', 'キャンセル']     // buttonLabels
        );
       
    },
    uploadPhoto:(imageUrl)=>{
        alert(imageUrl);
    },
    //写真投稿
    postPhoto: (file, userId, memberId = null) =>{
        let formData = new FormData()
        formData.append('file', file)
        formData.append('UserId', userId)
        if(memberId){
            formData.append('MemberId', memberId)   
        }
        let config = {
        headers: {
            "Access-Control-Allow-Origin": "*",
            'content-type': 'multipart/form-data'
        }
        }
        return axios.post(API_URL + "ApUpload.php", formData, config).then(apiSuccess).catch(apiError)
    },
    //写真取得
    getPhoto:(MemberId,Photo,MySelf=false)=>{
        var config = {
            headers: { 'Access-Control-Allow-Origin': '*' }
        };
        if(MySelf){
            var url = API_URL + 'ApPhoto.php' + '?UserId=' + MemberId;
            url += '&Group=member' + '&Photo=' + Photo + '&MySelf=1&D=1';
        }else{
            var url = API_URL + 'ApPhoto.php' + '?UserId=' + MemberId;
            url += '&Group=member' + '&Photo=' + Photo + '&D=1';
        }
        return axios.get(url, {
            headers: { 'Access-Control-Allow-Origin': '*' }
        }).then(apiSuccess).catch(apiError)
    },
    //ユーザー情報
    getUserInfo:( userId ,memberId=null ) => {
        //var url = API_URL + 'ApUserInfo.php' + '?UserId=' + localStorage.getItem(USERID) + '&MemberId=' + member + '&D=1';
        var url = API_URL + "ApUserInfo.php" + "?UserId=" + userId ;
        if(memberId){
            url += '&MemberId='+memberId;
        }
        var ntoken = localStorage.getItem('saveToken');

        if (ntoken) {
            url += "&Token=" + ntoken;
        }
        url += "&D=1";
        return axios.get(url, {
                headers: { "Access-Control-Allow-Origin": "*" }
            }).then(apiSuccess).catch(apiError)
    },
    //LOGIN
    setUserLogin: (userId)=>{
        var url = API_URL + "ApUserLogin.php" + "?UserId=" + userId + "&D=1"
        return axios.get(url, {
            headers: { "Access-Control-Allow-Origin": "*" }
        }).then(apiSuccess).catch(apiError)
    },
    
    //メッセージ投稿
    postMess: (message, userid, memberid) =>{
        let params = new URLSearchParams();
        params.append("UserId", userid);
        params.append("MemberId", memberid);
        params.append("Message", message);
        params.append("D", "1");
        return axios.post(API_URL + "ApMessage.php", params).then(apiSuccess).catch(apiError)
    },
    //メッセージ取得
    getMess: (userid, memberid) => {
        /** 
        let params = new URLSearchParams();
        params.append("UserId", userid);
        params.append("MemberId", memberid);
        params.append("D", "1");
        */
        var url = API_URL + "ApChatList.php";
        url += "?UserId="+userid;
        url += "&MemberId=" + memberid;
        url += "&D=1";
        return axios.get(url, {
            headers: { "Access-Control-Allow-Origin": "*" }
           
        }).then(apiSuccess2).catch(apiError)
    },
    //詳細検索
    getDetailSearch:(userid,param,page=0)=>{
        //let params = new URLSearchParams();
       let params = {};
       
        for (var key in param){
            //params.append(key,param[key]);
            
                params[key] = param[key];
            
        } 
        params["UserId"] = userid;
        
        params["Page"]= page;
        
        params["D"] =1;

        return axios.get(API_URL + "ApSearch.php", { params }).then(apiSuccess2).catch(apiError)
        /*
        return axios.get(url,{
            headers: { "Access-Control-Allow-Origin": "*" }
        }).then(apiSuccess2).catch(apiError)
        */
    },
    blockUser:(userid,memberid,block)=>{
        let params = {
            UserId: userid,
            MemberId: memberid,
            Block: block,
            D: 1
        }; 
        return axios.get(API_URL + "ApUserBlock.php", { params }).then(apiSuccess).catch(apiError)
    }

}
