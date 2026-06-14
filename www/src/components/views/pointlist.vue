<template>
<div>

<!--　独自headerここから　-->
<link rel="stylesheet" href="http://icomi.net/site_css/icomi.css" />
<myheader title="ゴールド一覧"></myheader>

<!--　独自headerここまで　-->

<font size="4">
<section id="content">
  <div class="pointText">
    <p class="pointAttention">１ゴールド　{$_ptyen_}円</p>
    <hr color="#91AE37">
    <table cellspacing="0" class="point" align="center">
    {$_loop=PointValue_}
       <tr>
        <th class="bg" scope="row" align="left">{$_ptname_}</th>
        <td class="bg" align="left">　　1回⇒{$_ptval_}ゴールド</td>
      </tr>
    {$_/loop_}
    </table>
    <hr color="#91AE37">
    <p class="pointNotice">※現在のゴールドです。<br>
    キャンペーンなどがあれば随時変更になります。</p>
  </div>
</section>
</font>

<myfooter pattern="normal"><myfooter>
</div>
</template>
<script>
export default {}
</script>