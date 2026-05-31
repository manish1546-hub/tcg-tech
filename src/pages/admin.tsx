import { useState } from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { FileText, FileSignature, Receipt, Download, Plus, Trash2 } from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    sessionStorage.getItem("admin_auth") === "true"
  );
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";
    if (password === correctPassword) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
    } else {
      toast({ title: "Error", description: "Incorrect password", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
  };

  if (!isAuthenticated) {
    return (
      <PageWrapper>
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-[#111] px-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1A1A1A] p-8 rounded-3xl border border-gray-100 dark:border-white/10 shadow-xl">
            <h1 className="text-2xl font-bold mb-6 text-center">Admin Access</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12"
              />
              <Button type="submit" className="w-full h-12 bg-gradient-to-r from-[#A100FF] to-[#C300FF] text-white rounded-xl">
                Login
              </Button>
            </form>
          </div>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="min-h-[90vh] bg-gray-50 dark:bg-[#111] py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <Button variant="outline" onClick={handleLogout}>Logout</Button>
          </div>

          <Tabs defaultValue="invoice" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 h-14 bg-white dark:bg-[#1A1A1A] rounded-xl p-1 shadow-sm">
              <TabsTrigger value="invoice" className="rounded-lg data-[state=active]:bg-[#A100FF] data-[state=active]:text-white transition-all"><Receipt className="w-4 h-4 mr-2" /> Invoice</TabsTrigger>
              <TabsTrigger value="letter" className="rounded-lg data-[state=active]:bg-[#A100FF] data-[state=active]:text-white transition-all"><FileSignature className="w-4 h-4 mr-2" /> Letters</TabsTrigger>
              <TabsTrigger value="salary" className="rounded-lg data-[state=active]:bg-[#A100FF] data-[state=active]:text-white transition-all"><FileText className="w-4 h-4 mr-2" /> Salary Slip</TabsTrigger>
            </TabsList>

            <TabsContent value="invoice">
              <InvoiceGenerator />
            </TabsContent>
            
            <TabsContent value="letter">
              <LetterGenerator />
            </TabsContent>
            
            <TabsContent value="salary">
              <SalarySlipGenerator />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageWrapper>
  );
}

// ----------------- SUBCOMPONENTS -----------------

function InvoiceGenerator() {
  const [items, setItems] = useState([{ desc: "", qty: 1, rate: 0 }]);
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: "INV-001",
    date: new Date().toISOString().split('T')[0],
    clientName: "",
    clientEmail: "",
    gstType: "IGST"
  });
  
  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.rate), 0);
  const tax = subtotal * 0.18; // 18% GST

  const handleDownload = async () => {
    const element = document.getElementById("invoice-preview");
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice_${invoiceData.invoiceNumber}.pdf`);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-white dark:bg-[#1A1A1A] p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm space-y-6">
        <h2 className="text-xl font-semibold">Invoice Details</h2>
        <div className="grid grid-cols-2 gap-4">
          <Input placeholder="Invoice Number" value={invoiceData.invoiceNumber} onChange={e => setInvoiceData({...invoiceData, invoiceNumber: e.target.value})} />
          <Input type="date" value={invoiceData.date} onChange={e => setInvoiceData({...invoiceData, date: e.target.value})} />
          <Input placeholder="Client Name" value={invoiceData.clientName} onChange={e => setInvoiceData({...invoiceData, clientName: e.target.value})} />
          <select className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm" value={invoiceData.gstType} onChange={e => setInvoiceData({...invoiceData, gstType: e.target.value})}>
            <option value="IGST">IGST (18%)</option>
            <option value="CGST_SGST">CGST (9%) + SGST (9%)</option>
          </select>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">Items</h3>
            <Button size="sm" variant="outline" onClick={() => setItems([...items, { desc: "", qty: 1, rate: 0 }])}><Plus className="w-4 h-4 mr-1" /> Add</Button>
          </div>
          {items.map((item, i) => (
            <div key={i} className="flex gap-2 items-center">
              <Input placeholder="Description" className="flex-1" value={item.desc} onChange={e => {
                const newItems = [...items];
                newItems[i].desc = e.target.value;
                setItems(newItems);
              }} />
              <Input type="number" placeholder="Qty" className="w-20" value={item.qty} onChange={e => {
                const newItems = [...items];
                newItems[i].qty = Number(e.target.value);
                setItems(newItems);
              }} />
              <Input type="number" placeholder="Rate" className="w-24" value={item.rate} onChange={e => {
                const newItems = [...items];
                newItems[i].rate = Number(e.target.value);
                setItems(newItems);
              }} />
              <Button variant="ghost" size="icon" className="text-red-500" onClick={() => setItems(items.filter((_, idx) => idx !== i))}><Trash2 className="w-4 h-4" /></Button>
            </div>
          ))}
        </div>
        
        <Button onClick={handleDownload} className="w-full bg-[#A100FF] hover:bg-[#C300FF] text-white"><Download className="w-4 h-4 mr-2" /> Download PDF</Button>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm text-black min-h-[600px] flex flex-col" id="invoice-preview">
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-2xl font-black text-[#A100FF]">CLUSTERS TECHNOLOGY</h1>
            <p className="text-sm text-gray-500">Tamil Nadu, India</p>
            <p className="text-sm text-gray-500">contact@tcgtech.in</p>
          </div>
          <div className="text-right">
            <h2 className="text-3xl font-bold text-gray-200 uppercase tracking-widest">INVOICE</h2>
            <p className="font-semibold mt-2">{invoiceData.invoiceNumber}</p>
            <p className="text-sm text-gray-500">Date: {invoiceData.date}</p>
          </div>
        </div>

        <div className="mb-12">
          <p className="text-sm font-semibold text-gray-400 uppercase">Billed To</p>
          <p className="font-bold text-lg">{invoiceData.clientName || "Client Name"}</p>
        </div>

        <table className="w-full mb-8 text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-black">
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Qty</th>
              <th className="py-2 text-right">Rate</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-gray-100">
                <td className="py-3">{item.desc || "Item"}</td>
                <td className="py-3 text-right">{item.qty}</td>
                <td className="py-3 text-right">₹{item.rate}</td>
                <td className="py-3 text-right">₹{item.qty * item.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-auto ml-auto w-1/2 space-y-2">
          <div className="flex justify-between text-gray-600"><p>Subtotal</p><p>₹{subtotal.toFixed(2)}</p></div>
          <div className="flex justify-between text-gray-600"><p>Tax (18%)</p><p>₹{tax.toFixed(2)}</p></div>
          <div className="flex justify-between font-bold text-xl pt-2 border-t-2 border-black"><p>Total</p><p>₹{(subtotal + tax).toFixed(2)}</p></div>
        </div>
      </div>
    </div>
  );
}

function LetterGenerator() {
  const [data, setData] = useState({ to: "", subject: "", body: "" });

  const handleDownload = async () => {
    const element = document.getElementById("letter-preview");
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Letter.pdf");
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-white dark:bg-[#1A1A1A] p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold mb-4">Letter Details</h2>
        <Input placeholder="Recipient Name / Title" value={data.to} onChange={e => setData({...data, to: e.target.value})} />
        <Input placeholder="Subject" value={data.subject} onChange={e => setData({...data, subject: e.target.value})} />
        <textarea 
          className="w-full min-h-[200px] p-3 rounded-md border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-[#A100FF]"
          placeholder="Letter Body..."
          value={data.body}
          onChange={e => setData({...data, body: e.target.value})}
        />
        <Button onClick={handleDownload} className="w-full bg-[#A100FF] hover:bg-[#C300FF] text-white"><Download className="w-4 h-4 mr-2" /> Download PDF</Button>
      </div>
      
      <div className="bg-white p-10 rounded-2xl border border-gray-200 shadow-sm text-black min-h-[600px]" id="letter-preview">
        <div className="border-b-2 border-[#A100FF] pb-4 mb-8 text-center">
          <h1 className="text-2xl font-black text-[#A100FF]">CLUSTERS TECHNOLOGY</h1>
          <p className="text-sm text-gray-500">Tamil Nadu, India | contact@tcgtech.in</p>
        </div>
        <p className="mb-6">{new Date().toLocaleDateString()}</p>
        <p className="font-semibold mb-6">To:<br/>{data.to || "[Recipient]"}</p>
        <p className="font-bold mb-6 underline">Subject: {data.subject || "[Subject]"}</p>
        <div className="whitespace-pre-wrap leading-relaxed mb-16">{data.body || "[Letter body will appear here]"}</div>
        <div>
          <p className="font-semibold">Sincerely,</p>
          <div className="h-12"></div>
          <p>Authorized Signatory</p>
          <p className="font-semibold">TCG Technology</p>
        </div>
      </div>
    </div>
  );
}

function SalarySlipGenerator() {
  const [data, setData] = useState({ name: "", basic: 0, allowances: 0, deductions: 0 });

  const handleDownload = async () => {
    const element = document.getElementById("salary-preview");
    if (!element) return;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Salary_Slip.pdf");
  };

  const total = Number(data.basic) + Number(data.allowances) - Number(data.deductions);

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-white dark:bg-[#1A1A1A] p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm space-y-4">
        <h2 className="text-xl font-semibold mb-4">Salary Details</h2>
        <Input placeholder="Employee Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} />
        <Input type="number" placeholder="Basic Salary" value={data.basic || ''} onChange={e => setData({...data, basic: Number(e.target.value)})} />
        <Input type="number" placeholder="Allowances" value={data.allowances || ''} onChange={e => setData({...data, allowances: Number(e.target.value)})} />
        <Input type="number" placeholder="Deductions" value={data.deductions || ''} onChange={e => setData({...data, deductions: Number(e.target.value)})} />
        <Button onClick={handleDownload} className="w-full bg-[#A100FF] hover:bg-[#C300FF] text-white"><Download className="w-4 h-4 mr-2" /> Download PDF</Button>
      </div>

      <div className="bg-white p-10 rounded-2xl border border-gray-200 shadow-sm text-black min-h-[600px]" id="salary-preview">
        <div className="text-center mb-8 border-b-2 border-gray-200 pb-6">
          <h1 className="text-2xl font-black text-[#A100FF]">CLUSTERS TECHNOLOGY</h1>
          <h2 className="text-lg font-bold mt-2 uppercase">Salary Slip - {new Date().toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
        </div>

        <div className="mb-8">
          <p><span className="font-semibold w-32 inline-block">Employee:</span> {data.name || "[Name]"}</p>
        </div>

        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100"><th className="border p-2 text-left w-1/2">Earnings</th><th className="border p-2 text-left w-1/2">Amount</th></tr>
          </thead>
          <tbody>
            <tr><td className="border p-2">Basic Salary</td><td className="border p-2">₹{data.basic}</td></tr>
            <tr><td className="border p-2">Allowances</td><td className="border p-2">₹{data.allowances}</td></tr>
            <tr><td className="border p-2 font-bold bg-gray-50">Gross Earnings</td><td className="border p-2 font-bold bg-gray-50">₹{Number(data.basic) + Number(data.allowances)}</td></tr>
            
            <tr className="bg-gray-100"><th className="border p-2 text-left" colSpan={2}>Deductions</th></tr>
            <tr><td className="border p-2">Total Deductions</td><td className="border p-2 text-red-600">₹{data.deductions}</td></tr>
            
            <tr><td className="border p-2 font-black text-lg bg-purple-50 text-[#A100FF]">NET SALARY</td><td className="border p-2 font-black text-lg bg-purple-50 text-[#A100FF]">₹{total}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
