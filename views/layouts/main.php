<!DOCTYPE html>
<html lang="en" dir="rtl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />

    <!-- <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@0.9.1/css/bulma.min.css"> -->
    <link rel="stylesheet" href="styles/scss/main.css">
    <link rel="stylesheet" href="styles/scss/all.min.css">
    <link rel="shortcut icon" href="<?= env('APP_FAVICON') ?>" type="image/x-icon">
    <script src="js/all.min.js"></script>
    <script type="module" src="js/main.js"></script>
  <meta http-equiv="X-UA-Compatible" content="IE=7">
    <title><?= env('APP_NAME') ?></title>
 

  </head>
  <body>
  <?php  
    $url = $_SERVER["REQUEST_URI"];
   $url= explode("/", $url)[1];
   $url1 = explode("?", $url)[0];
   
  $url1!= 'login' ?include base_path() . 'views/partials/navbar.php':'';

  ?>
<div class="main">
  <?php include base_path() .'views/partials/message.php'; ?>
   {{content}}

</div>



  </body>
</html>