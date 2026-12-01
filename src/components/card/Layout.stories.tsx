import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../../icons";
import { ThemeCompare } from "../../stories/ThemeCompare";
import { Button } from "../button/Button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/Tabs";
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "../table/Table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../accordion/Accordion";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../breadcrumb/Breadcrumb";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../pagination/Pagination";
import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../sidebar/Sidebar";
import { Avatar } from "../avatar/Avatar";
import { Separator } from "../separator/Separator";

const meta = {
  title: "Layout & Navigation/Overview",
  component: Card,
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/6LZ8qUS1taVJUP5x5q3KMk/Gaga_DS?node-id=9-161" } },
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [["Iced Milk Tea", "BEV-014", "2", "7,000 Ks"], ["Paw San Rice 5kg", "GRO-001", "1", "18,500 Ks"], ["Shan Noodles", "FOOD-203", "3", "12,000 Ks"]];

function Showcase() {
  return (
    <div className="flex gap-6">
      <Sidebar className="h-auto">
        <SidebarHeader>
          <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground"><Icon name="storefront" size="md" /></span>
          <span className="flex flex-col"><span className="type-label-semibold">Shwe Retail</span><span className="type-caption-regular text-muted-foreground">Inventory</span></span>
        </SidebarHeader>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarMenu><SidebarMenuItem><SidebarMenuButton icon={<Icon name="squares-four" />} active>Dashboard</SidebarMenuButton></SidebarMenuItem></SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Stock</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem><SidebarMenuButton icon={<Icon name="package" />} count={3}>Items</SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton asChild icon={<Icon name="warehouse" />}><a href="#warehouses">Warehouses</a></SidebarMenuButton></SidebarMenuItem>
            <SidebarMenuItem><SidebarMenuButton icon={<Icon name="truck" />}>Deliveries</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </Sidebar>
      <div className="flex w-190 flex-col gap-6 py-6">
        <Breadcrumb><BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#inventory">Inventory</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="#items">Items</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Iced Milk Tea</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList></Breadcrumb>
        <Tabs defaultValue="overview">
          <TabsList><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="orders">Orders</TabsTrigger><TabsTrigger value="reports">Reports</TabsTrigger><TabsTrigger value="x" disabled>Disabled</TabsTrigger></TabsList>
          <TabsContent value="overview">
            <Card className="w-95">
              <CardHeader><CardTitle>Card title</CardTitle><CardDescription>Card description goes here.</CardDescription></CardHeader>
              <CardContent>Card content area. Put any components here.</CardContent>
              <CardFooter><Button variant="outline">Cancel</Button><Button>Save</Button></CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
        <Table>
          <TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Code</TableHead><TableHead>Qty</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader>
          <TableBody>{rows.map((r, i) => <TableRow key={r[1]} data-state={i === 1 ? "selected" : undefined}>{r.map((c, j) => <TableCell key={j} className={j === 3 ? "text-right" : undefined}>{c}</TableCell>)}</TableRow>)}</TableBody>
          <TableFooter><TableRow><TableCell colSpan={3}>Total</TableCell><TableCell className="text-right">37,500 Ks</TableCell></TableRow></TableFooter>
        </Table>
        <Pagination><PaginationContent>
          <PaginationItem><PaginationPrevious href="#p1" /></PaginationItem>
          <PaginationItem><PaginationLink href="#p1">1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#p2" isActive>2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#p3">3</PaginationLink></PaginationItem>
          <PaginationItem><PaginationEllipsis /></PaginationItem>
          <PaginationItem><PaginationLink href="#p9">9</PaginationLink></PaginationItem>
          <PaginationItem><PaginationNext href="#p3" /></PaginationItem>
        </PaginationContent></Pagination>
        <Accordion type="single" collapsible defaultValue="a" className="w-105">
          <AccordionItem value="a"><AccordionTrigger>Is it accessible?</AccordionTrigger><AccordionContent>Yes. It follows the WAI-ARIA design pattern.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger>Is it styled?</AccordionTrigger><AccordionContent>Yes, with Gaga DS tokens.</AccordionContent></AccordionItem>
          <AccordionItem value="c"><AccordionTrigger>Is it animated?</AccordionTrigger><AccordionContent>Yes.</AccordionContent></AccordionItem>
        </Accordion>
        <div className="flex items-center gap-3">
          <Avatar alt="Su Myat" initials="SM" size="sm" /><Avatar alt="Su Myat" initials="SM" /><Avatar alt="Su Myat" initials="SM" size="lg" />
          <Separator orientation="vertical" className="h-6" /><span className="type-body-small text-muted-foreground">Separator</span>
        </div>
      </div>
    </div>
  );
}

export const Overview: Story = { render: () => <Showcase /> };
export const LightAndDark: Story = { render: () => <ThemeCompare><Showcase /></ThemeCompare> };
