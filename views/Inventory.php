<?php

use Illuminate\Support\Facades\App;

class Inventory extends TCPDF
{
    public $UsersId;
    public $OrderID;
    public $Orders;
    public function __construct(
        $orientation = 'P',
        $unit = 'mm',
        $format = 'A6',   // ← تم التعديل هنا
        $unicode = true,
        $encoding = 'UTF-8',
        $diskcache = false,
        $pdfa = false
    ) {
        parent::__construct($orientation, $unit, $format, $unicode, $encoding, $diskcache, $pdfa);
        $this->OrderID=filter_input(INPUT_GET,'id',FILTER_SANITIZE_NUMBER_INT) ?? null;

         $this->SetCreator('TCPDF');
        $this->SetAuthor('Store');
        $this->SetTitle('فاتورة');
        $this->SetFont('dejavusans', '', 9);

        // دعم العربية
        $this->setRTL(true);
        $this->SetMargins(5, 10, 5);
        $this->setHeaderMargin(5);
        $this->setFooterMargin(5);

        $this->AddPage();

        // الهيدر الصحيح

    }

    public function Header()
    {
        $this->SetFont('dejavusans', '', 11);
        $this->Cell(0, 8, env('APP_NAME'), 0, 1, 'C');
        $this->Orders= App()->models->Read("SELECT * FROM Orders join Customers on Orders.CustomerID=Customers.CustomerID  where OrderID={$this->OrderID} ");
        $this->Cell(0, 0,   'رقم فاتوره '.$this->Orders[0]['OrderID'], 0, 1, 'C');
        $this->Cell(0,0, $this->Orders[0]['OrderDate'],0,1,'C');
        $this->Cell(0, 0,  $this->Orders[0]['CustomerName'], 0, 1, 'C');
    }

    public function body()
    {
        $this->Ln(20);
      
      

       // $this->Cell(0,  0, 'جدول الأصناف', 1, 1, 'R');
         
        
        $html = '
       
        <table border="1" cellpadding="3">
            <thead>
                <tr style="background-color:#f1f1f1;">
                    <th width="40%">الصنف</th>
                    <th width="20%">الكمية</th>
                    <th width="20%">السعر</th>
                    <th width="20%">الإجمالي</th>
                </tr>
            </thead>
            <tbody>
            ';
            $items=App()->models->Read("SELECT * FROM OrderDetails JOIN Products ON Products.ProductID=OrderDetails.ProductID where OrderID={$this->OrderID} ");
                foreach($items as $va)
                {
                   
                    $html.='
                         <tr>
                            <td width="40%">'.$va['ProductName'].'</td>
                            <td width="20%" >'.$va['Quantity'].'</td>
                            <td  width="20%">'.$va['UnitPrice'].'</td>
                            <td  width="20%" >'.$va['TotalPrice'].'</td>
                        </tr>
                    ';
                    
                }
                
       $html.= '
            </tbody>
        </table>
       
        ';

        $this->writeHTML($html, true, false, false, false, '');
        $this->Cell(0,0,    'الإجمالي :'  . $this->Orders[0]["TotalAmount"] ,0,1,'R');
        

    }

    public function end()
    {
        $this->Output($this->Orders[0]['CustomerName'] . '.pdf', 'I');
    }
}

$pdf = new Inventory();
$pdf->body();
$pdf->end();









