import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { Icon } from "../../icons";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../accordion/Accordion";
import { Avatar } from "../avatar/Avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../breadcrumb/Breadcrumb";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../pagination/Pagination";
import { Sidebar, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../sidebar/Sidebar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../table/Table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs/Tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./Card";

describe("Layout & navigation", () => {
  it("Tabs switch panels", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList>
        <TabsContent value="a">Panel A</TabsContent><TabsContent value="b">Panel B</TabsContent>
      </Tabs>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Panel B");
  });

  it("Accordion opens and closes", async () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="x"><AccordionTrigger>Question</AccordionTrigger><AccordionContent>Answer</AccordionContent></AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Question" });
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("Pagination marks the current page; Breadcrumb marks the current page", () => {
    render(
      <div>
        <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/a">Inventory</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>Item</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
        <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#1" /></PaginationItem><PaginationItem><PaginationLink href="#2" isActive>2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#3" /></PaginationItem></PaginationContent></Pagination>
      </div>,
    );
    expect(screen.getByRole("link", { name: "2" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "2" }).className).toContain("border-input");
    expect(screen.getByText("Item")).toHaveAttribute("aria-current", "page");
  });

  it("Sidebar items: active state, count, and links keep their icon", () => {
    render(
      <Sidebar><SidebarMenu>
        <SidebarMenuItem><SidebarMenuButton icon={<Icon name="squares-four" />} active>Dashboard</SidebarMenuButton></SidebarMenuItem>
        <SidebarMenuItem><SidebarMenuButton asChild icon={<Icon name="package" />} count={3}><a href="/stock">Stock</a></SidebarMenuButton></SidebarMenuItem>
      </SidebarMenu></Sidebar>,
    );
    expect(screen.getByRole("button", { name: "Dashboard" })).toHaveAttribute("aria-current", "page");
    const link = screen.getByRole("link", { name: /Stock/ });
    expect(link.querySelector("svg")).toBeTruthy();
    expect(link).toHaveTextContent("3");
  });

  it("Avatar falls back to initials", () => {
    render(<Avatar alt="Su Myat" initials="SM" />);
    expect(screen.getByRole("img", { name: "Su Myat" })).toHaveTextContent("SM");
  });

  it("has no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Card><CardHeader><CardTitle>Title</CardTitle></CardHeader><CardContent>Body</CardContent></Card>
        <Table><TableHeader><TableRow><TableHead>Item</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>Tea</TableCell></TableRow></TableBody></Table>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
