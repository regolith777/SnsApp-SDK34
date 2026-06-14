<template>
<div>

<style type="text/css">
.other-table-ul {
  display: table;
  table-layout: fixed;
  text-align: center;
  width: 100%;
}
.other-table-ul li {
  display: table-cell;
  vertical-align: middle;
  padding: 1px 1px;
}
.supe {
	margin: 20px 0 10px 0;
}

.supe2 {
	margin: 10px 0 10px 0;
}

</style>

<!-- このタグは消さないでください -->

<!--　独自headerここから　-->
<link rel="stylesheet" href="http://icomi.net/site_css/icomi.css" />
<myheader title="マイページ"></myheader>

<!--　独自headerここまで　-->



<section id="mypagecontent">

<!--　本人写真とかここから-->

<div class="top_profile">
<img class="text_float user_img" src="{$_myImgPath_}" width="100" height="100" alt="NO PHOTO" />
<p class="text_left p_cut">ニックネーム：{$_myname_}</p>
<p class="text_left p_cut">ユーザーID：{$_myid_}</p>
<p class="text_left_si p_cut">所持ゴールド：{$_ptmy_}</p>
<p class="button"><a href="http://{$_domain_}/p/apl_campaign.asp?id={$_myid_}&Q={$_Q_}">アイコミからのお知らせ：{$_NoReadCnt_}件</a></p>
</div>

<br />

<!--　本人写真とかここまで-->

<!-- デフォルトは新着チャット、お知らせ非表示 -->
<!--
  <table style="background-image:url(http://{$_domain_}/site_img/appli/menuBtnCenter.PNG);background-repeat: no-repeat;width:100%;background-position : center bottom;background-size:100% 100%;">
    <tr>
      <td align="center">
        <b>
        <font size="5px">サイトからのお知らせ</font><br>
        <a href="http://{$_domain_}/p/apl_campaign.asp?id={$_myid_}&Q={$_Q_}" style="text-decoration: none;"><font size="5px">（{$_NoReadCnt_}）件</font></a><br>
        </b>
      </td>
    </tr>
  </table>
-->

<!--　告知バナーここから　-->

<!--

<ul class="other-table-ul supe">
<li>
<a href="http://{$_domain_}/p/apl_friendlist.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/tyattomuryo.png" width="98%" alt="チャット無料中" /></a></li>
</ul>

<ul class="other-table-ul supe2">
<li><a href="http://{$_domain_}/fp/apl_bonus.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/roguinbonasu.png" width="98%" alt="毎日ログインボーナス" /></a></li>
</ul>

-->

<!--　告知バナーここまで　-->

<br>
{$_Campaign1_}

<!--　独自ナビここから　-->

<ul class="other-table-ul">
<li>
<a href="http://{$_domain_}/p/apl_prof_image_list.asp?Q={$_Q_}&id={$_myid_}"><img src="http://{$_domain_}/site_img/icomi/syasinkensaku.png" width="95%" alt="写真検索" /></a>
</li>
<li>
<a href="#" class="PopupFileUpMenu"><img src="http://{$_domain_}/site_img/icomi/syasinsettei.png" width="95%" alt="写真設定" /></a>
</li>
<li>
<a href="http://{$_domain_}/p/apl_setting_menu.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/purofuhensyu.png" width="95%" alt="プロフ編集" /></a>
</li>
</ul>
<ul class="other-table-ul">
<li>
<a href="http://{$_domain_}/p/apl_help_in_faq.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/herupu.png" width="95%" alt="Ｑ＆Ａ" /></a>
</li>
<li>
<a href="http://{$_domain_}/p/apl_help_in_contact.asp?Q={$_Q_}&id={$_myid_}"><img src="http://{$_domain_}/site_img/icomi/otoiawase.png" width="95%" alt="お問い合せ" /></a>
</li>
<li>
<a href="http://{$_domain_}/p/apl_option.asp?Q={$_Q_}&id={$_myid_}"><img src="http://{$_domain_}/site_img/icomi/settei.png" width="95%" alt="設定" /></a>
</li>
</ul>
<ul class="other-table-ul">
<li>
<a href="http://{$_domain_}/p/apl_help_login_pointlist.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/gorudoitiran.png" width="95%" alt="ゴールド一覧" /></a>
</li>
<li>
<a href="http://{$_domain_}/p/apl_help_in_kiyaku.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/riyokiyaku.png" width="95%" alt="利用規約" /></a>
</li>
<li>
<a href="http://{$_domain_}/p/apl_help_in_tokusyou.asp?id={$_myid_}&Q={$_Q_}"><img src="http://{$_domain_}/site_img/icomi/tokusyoho.png" width="95%" alt="特商法" /></a>
</li>
</ul>

<!--　独自ナビここまで　-->

</section>

  <ul id="PopupContextMenuContent" class="MypageImageMenu"><!-- このタグは消さないでください -->
    <li><a href="#" class="calluploader" data-imgtarget="ProfImg" data-picsrc="camera">カメラで</a></li>
    <li><a href="#" class="calluploader" data-imgtarget="ProfImg" data-picsrc="album">アルバムから</a></li>
    <li><a href="#" id="PCMC_Close" class="MypageImageMenu_Close" style="padding-top:0.5em;padding-bottom:0.5em"><center>閉じる</center></a></li>
  </ul>

  <myfooter pattern="normal"><myfooter>
</div>
</template>
<script>
export default {}
</script>