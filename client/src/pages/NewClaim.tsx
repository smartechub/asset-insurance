import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertClaimSchema, type InsertClaim } from "@shared/schema";
import { useCreateClaim } from "@/hooks/use-claims";
import { useLocation } from "wouter";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileUpload } from "@/components/FileUpload";
import { Separator } from "@/components/ui/separator";
import { Loader2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Schema refinement for numeric inputs which come as strings from HTML inputs
const formSchema = insertClaimSchema.extend({
  payableAmount: z.coerce.number().min(0),
  recoverAmount: z.coerce.number().min(0),
  fileCharge: z.coerce.number().min(0),
});

export default function NewClaim() {
  const [, setLocation] = useLocation();
  const { mutate, isPending } = useCreateClaim();
  const { toast } = useToast();

  const form = useForm<InsertClaim>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      employeeId: "",
      employeeName: "",
      inventoryNo: "",
      assetType: "Laptop",
      damageDate: new Date().toISOString().split('T')[0], // Today as YYYY-MM-DD
      effectedPart: "",
      caseId: "",
      serialNo: "",
      payableAmount: 0,
      recoverAmount: 0,
      fileCharge: 0,
      claimStatus: "Pending",
      employeeFileChargeStatus: "Pending",
      remark: "",
      damageImagesUrl: "",
      repairImagesUrl: "",
      quotationUrl: "",
      invoiceUrl: "",
      claimFormUrl: "",
      otherDocumentsUrl: "",
    },
  });

  function onSubmit(values: InsertClaim) {
    mutate(values, {
      onSuccess: () => {
        setLocation("/");
      },
      onError: (err) => {
        console.error(err);
      }
    });
  }

  // Handle errors that don't match schema (debugging helper)
  const onError = (errors: any) => {
    console.log("Validation Errors:", errors);
    toast({
      title: "Validation Error",
      description: "Please check all required fields marked in red.",
      variant: "destructive",
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-display">New Insurance Claim</h2>
          <p className="text-muted-foreground mt-1">File a new claim for damaged company assets.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setLocation("/")} disabled={isPending}>
            <X className="mr-2 h-4 w-4" /> Cancel
          </Button>
          <Button onClick={form.handleSubmit(onSubmit, onError)} disabled={isPending} className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
            {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Submit Claim
          </Button>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit, onError)} className="space-y-8">
          
          {/* Employee & Asset Details */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-display">Employee & Asset Information</CardTitle>
              <CardDescription>Basic details about the employee and the affected hardware.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="employeeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Employee ID</FormLabel>
                    <FormControl><Input placeholder="EMP-001" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="employeeName"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Employee Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="assetType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asset Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Laptop">Laptop</SelectItem>
                        <SelectItem value="Desktop">Desktop</SelectItem>
                        <SelectItem value="Monitor">Monitor</SelectItem>
                        <SelectItem value="Mobile">Mobile</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="inventoryNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Inventory No.</FormLabel>
                    <FormControl><Input placeholder="INV-2024-001" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="serialNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Serial Number</FormLabel>
                    <FormControl><Input placeholder="S/N: 5CD23..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Damage Details */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-display">Damage & Repair Details</CardTitle>
              <CardDescription>Specifics about the incident and required repairs.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="damageDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Damage Date</FormLabel>
                    <FormControl><Input type="date" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="repairDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Repair Date (Optional)</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field} 
                        value={field.value || ""} 
                        onChange={(e) => field.onChange(e.target.value || null)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="caseId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Case ID (Optional)</FormLabel>
                    <FormControl><Input placeholder="CASE-999" {...field} value={field.value || ""} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="effectedPart"
                render={({ field }) => (
                  <FormItem className="md:col-span-3">
                    <FormLabel>Effected Part(s)</FormLabel>
                    <FormControl><Input placeholder="Screen, Hinge, Keyboard..." {...field} value={field.value || ""} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="remark"
                render={({ field }) => (
                  <FormItem className="md:col-span-3">
                    <FormLabel>Remarks / Description</FormLabel>
                    <FormControl><Textarea placeholder="Describe how the damage occurred..." className="min-h-[100px]" {...field} value={field.value || ""} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Financials */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-display">Financials & Status</CardTitle>
              <CardDescription>Cost breakdown and current processing status.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <FormField
                  control={form.control}
                  name="payableAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payable Amount ($)</FormLabel>
                      <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="recoverAmount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recover Amount ($)</FormLabel>
                      <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fileCharge"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>File Charge ($)</FormLabel>
                      <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="claimStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Claim Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Hold">Hold</SelectItem>
                          <SelectItem value="Approved">Approved</SelectItem>
                          <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="employeeFileChargeStatus"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Employee File Charge Status</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Complete">Complete</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-display">Documentation</CardTitle>
              <CardDescription>Upload necessary proof and paperwork.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="damageImagesUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Damage Images (ZIP)" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="repairImagesUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Repair Images (ZIP)" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quotationUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Repair Quotation" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="invoiceUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Invoice" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="claimFormUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Signed Claim Form" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="otherDocumentsUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <FileUpload 
                        label="Other Documents" 
                        value={field.value || ""} 
                        onChange={field.onChange} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
}
