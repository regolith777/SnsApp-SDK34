/*
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
var isPush = false;
var backUrl = "";
var detailParam = {};
var app = {
    // Application Constructor
    initialize: function() {
        this.bindEvents();
    },
    // Bind Event Listeners
    //
    // Bind any events that are required on startup. Common events are:
    // 'load', 'deviceready', 'offline', and 'online'.
    bindEvents: function() {
        document.addEventListener('deviceready', this.onDeviceReady, false);
    },
    // deviceready Event Handler
    //
    // The scope of 'this' is the event. In order to call the 'receivedEvent'
    // function, we must explicitly call 'app.receivedEvent(...);'
    onDeviceReady: function() {
        app.receivedEvent('deviceready');
        //codePush.sync();
    },
    // Update DOM on a Received Event
    receivedEvent: function(id) {
       
		document.addEventListener("resume", this.onResume, false);
	
		if (typeof(FCMPlugin) !== 'undefined') {
        FCMPlugin.onTokenRefresh(function(token){
            if(token){
                localStorage.setItem('saveToken', token);
            //navigator.notification.alert( token ,function(){},"token");
            //postdata(token);
            }
        });
        
		FCMPlugin.getToken(function(token){
            if(token){
            localStorage.setItem('saveToken', token);
            //postdata(token);
             //navigator.notification.alert(token,function(){},"token");
            }else{
                var ntoken = localStorage.getItem('saveToken');
                //navigator.notification.alert(ntoken,function(){},"ntoken");
                //postdata(ntoken);

            }
        },function(err){
            navigator.notification.alert(err,function(){},"error");
        });
        
        FCMPlugin.onNotification(function(data){
            if(data.wasTapped){
              //Notification was received on device tray and tapped by the user.
              //alert( JSON.stringify(data) );
              isPush = true;
            }else{
              //Notification was received in foreground. Maybe the user needs to be notified.
              //alert( JSON.stringify(data) );
              isPush = true;
            }
        });
    }
    if (typeof (store) !== 'undefined') {
            var ntoken = localStorage.getItem('saveToken');
            initializeStore();
            initFCM();
            //if(!ntoken){
            setPermission();
            //} 
            //initadjust();
    }
               

    },
   onResume: function()  {
    // Handle the resume event
    //location.reload(true);
    //navigator.notification.alert("resume",function(){},"title");
   }
};

app.initialize();
function setPermission(){
    if(device.platform=='Android')// && parseInt(device.version.substr(0,1)) >= 6)
    {
       
        checkPermission();
    }
}

//	  パーミッションを許可しているかをチェック
//var permissions = cordova.plugins.permissions;
// カメラの場合
function checkPermission(){
    //alert("permissions:"+permissions);
    //alert("plist:"+plist);
    var permissions = cordova.plugins.permissions;
    var plist = [
        permissions.CAMERA,
        permissions.READ_EXTERNAL_STORAGE,
        permissions.POST_NOTIFICATIONS
    ];
    //alert('version: ' + device.version);
    
    
    permissions.hasPermission(
            plist,
            function(status){
                //successCallback
                if(status.hasPermission)
                {
                    //許可済み
                    ;
                }
                else
                {
                    //許可されていない。
                    requestPermission();
                }
            },
            function(status){
                //errorCallback
                coalert("許可チェックエラー");
            }
        );

    
    //パーミッションの許可リクエストを送る方法
    //確認ダイアログが表示され, 許可すれば true, 拒否すれば false が status.hasPermission として返ってきます.
    // カメラの場合
    function requestPermission(){
        permissions.requestPermissions(
            plist,
            //成功
            function(status) {
                if( status.hasPermission )
                {
                    //alert("許可した");
                }
                else
                {
                    //許可されなかった。
                    alert("全ての利用を許可してください");
                }
            },
            //失敗
            function(status) {
                //alert("利用許可エラー");
            }
        );
    }
    

}
function initFCM(){    
    console.log("Device Ready");    
    var push = PushNotification.init({ "android": {
            senderID: 'twopeace-b3709' ,
            icon: 'fcm_push_icon',
            iconColor: 'primary'
    }} );

    push.on('registration', function(data) {    
        console.log(data.registrationId);  
localStorage.setItem('saveToken', data.registrationId);  
//navigator.notification.alert( data.registrationId ,function(){},"token");
    });    

    push.on('notification', function(data) {    
        //console.log(data.message);    
        //alert(data.title+" Message: " +data.message);    
        // data.title,    
        // data.count,    
        // data.sound,    
        // data.image,    
        // data.additionalData    
        
        if(data.additionalData.coldstart) {
         
        }
        else if(data.additionalData.foreground) {
          // フォアグラウンド状態で通知を受信した場合
          // phonegap-plugin-push はフォアグラウンド時にバナー通知等を表示してくれない
          //alert(新着通知を受信しました\n${data.message}`);
          if(window.plugins.toast){
              window.plugins.toast.showLongTop(data.message, function(a){console.log('toast success: ' + a)}, function(b){alert('toast error: ' + b)});
          }
        }
        else {
          // アプリ起動済でバックグラウンドから復帰した場合
         
        }

        isPush = true;
    });   

    push.on('error', function(e) {
        console.log(e.message);    
    });    
}

function initializeStore() {
     window.nstore = window.CdvPurchase.store; 
     // Let's set a pretty high verbosity level, so that we see a lot of stuff
     // in the console (reassuring us that something is happening).
     nstore.verbosity = nstore.INFO;
 
     // We register a dummy product. It's ok, it shouldn't
     // prevent the store "ready" event from firing.
     nstore.register({
         id:    "app01_480_item",
         alias: "480 coins",
         type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
     });
     nstore.register({
         id:    'app01_960_item', // id without package name!
         alias: '960 coins',
         type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
     });
    nstore.register({
        id: 'app01_3000_item', // id without package name!
        alias: '3000 coins',
        type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
    });
    nstore.register({
        id: 'app01_5000_item', // id without package name!
        alias: '5000 coins',
        type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
    });
    nstore.register({
        id: 'app01_9800_item', // id without package name!
        alias: '9800 coins',
        type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
    });
    nstore.register({
        id: 'app01_19800_item', // id without package name!
        alias: '19800 coins',
        type:  CdvPurchase.ProductType.CONSUMABLE,
         platform: CdvPurchase.Platform.GOOGLE_PLAY
    });
     // When every goes as expected, it's time to celebrate!
     // The "ready" event should be welcomed with music and fireworks,
     // go ask your boss about it! (just in case)
     nstore.ready(function() {
      //   alert("\\o/ STORE READY \\o/");
     });
  // Log all errors
    nstore.error(function(error) {
      alert('ERROR ' + error.code + ': ' + error.message);
    });
    /*
    store.refresh();
    */
    nstore.initialize([
    CdvPurchase.Platform.GOOGLE_PLAY]);
    // store.update();
    
 }
 function initadjust(){
    //var adjustConfig = new AdjustConfig("hslquxyzuo00", AdjustConfig.EnvironmentSandbox);
     var adjustConfig = new AdjustConfig("vdkoph9rcq2o", AdjustConfig.EnvironmentProduction);
     adjustConfig.setConversionValueUpdatedCallbackListener(function(conversionValue) {
         console.log("Conversion value updated callback recveived");
         console.log("Conversion value: " + conversionValue);
       });
     Adjust.create(adjustConfig);
     var adjustEvent = new AdjustEvent(SendTbl["init"]);//"2phlm3");
     Adjust.trackEvent(adjustEvent);
}

