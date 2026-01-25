<?php

use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Date;
use Symfony\Component\VarDumper\Cloner\Data;

class Inventory extends TCPDF {
    public $OrderID;
    public $Orders;

    public function __construct() {
        // تنظيف أي مخرجات سابقة لمنع تلف الملف
        if (ob_get_length()) ob_end_clean();

        parent::__construct('P', 'mm', 'A6', true, 'UTF-8', false, false);
        
        $this->OrderID = (int)filter_input(INPUT_GET, 'id', FILTER_SANITIZE_NUMBER_INT);
        $this->Orders = App()->models->Read("SELECT * FROM Orders JOIN Customers ON Orders.CustomerID=Customers.CustomerID WHERE OrderID={$this->OrderID}");

        $this->setRTL(true); // تفعيل الكتابة من اليمين لليسار
        $this->SetMargins(5, 5, 5);
        $this->SetAutoPageBreak(true, 10);
        
        // استخدام خط يدعم العربية (freeserif هو الأضمن للعمل)
        $this->SetFont('freeserif', '', 10); 
        
        $this->AddPage();
    }

   public function Header()
    {
        // 1. الشعار (تم تصغيره وتوسيطه ليتناسب مع A6)
        // الإحداثي X تم ضبطه ليكون في المنتصف تقريباً لورقة عرضها 105mm
        if (file_exists(env('APP_LOGO'))) {
            $this->Image(env('APP_LOGO'), 40, 2, 25, '', 'PNG', '', 'T', false, 300, 'C');
        }
        
        $this->Ln(28); // النزول تحت الشعار

        // 2. اسم المتجر
        $this->SetFont('dejavusans', 'B', 10);
        $this->Cell(0, 5, env('APP_NAME'), 0, 1, 'C');

        // 3. معلومات الفاتورة
        $this->SetFont('dejavusans', '', 8);
        $this->Cell(0, 5, 'رقم فاتورة: ' . ($this->Orders[0]['OrderID'] ?? ''), 0, 1, 'C');
        
        $this->SetFillColor(240, 240, 240);
        $this->Cell(0, 6, 'التاريخ: ' . ($this->Orders[0]['OrderDate'] ?? ''), 1, 1, 'C', 1);
        $this->Cell(0, 6, 'العميل: ' . ($this->Orders[0]['CustomerName'] ?? ''), 1, 1, 'C');
        
        $this->Ln(2); 
    }

    public function body() {
        $this->Header();
        // تنسيق الجدول بلغة HTML بسيط ومتوافق
        $html = '
        <style>
            table { border-collapse: collapse; width: 100%; }
            th { background-color: #f2f2f2; font-weight: bold; text-align: center; border: 1px solid #000; }
            td { text-align: center; border: 1px solid #000; }
        </style>
        <table cellpadding="4">
            <thead>
                <tr>
                    <th width="40%">الصنف</th>
                    <th width="20%">الكمية</th>
                    <th width="20%">السعر</th>
                    <th width="20%">الإجمالي</th>
                </tr>
            </thead>
            <tbody>';

        $items = App()->models->Read("SELECT * FROM OrderDetails JOIN Products ON Products.ProductID=OrderDetails.ProductID WHERE OrderID={$this->OrderID}");
        
        foreach($items as $va) {
            $html .= '
                <tr>
                    <td width="40%">' . $va['ProductName'] . '</td>
                    <td width="20%">' . $va['Quantity'] . '</td>
                    <td width="20%">' . number_format($va['UnitPrice'], 2) . '</td>
                    <td width="20%">' . number_format($va['TotalPrice'], 2) . '</td>
                </tr>';
        }
        $html .= '</tbody></table>';

        $this->writeHTML($html, true, false, false, false, '');

        // منطقة الإجمالي أسفل الجدول
        $this->Ln(5);
        $this->SetFont('freeserif', 'B', 10);
        $this->Cell(0, 8, 'الإجمالي النهائي: ' . number_format($this->Orders[0]["TotalAmount"] ?? 0, 2), 'T', 1, 'R');
    }

    public function end() {
        $this->Output($this->Orders[0]['CustomerName']  . '.pdf', 'I');
        exit;
    }
}

// التشغيل
ob_clean();
$pdf = new Inventory();
$pdf->body();
$pdf->end();








