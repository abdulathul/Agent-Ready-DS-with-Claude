import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { Icon } from "../../icons";
import { Button } from "../button/Button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogFooter, AlertDialogTrigger } from "../alert-dialog/AlertDialog";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "../command/Command";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../dropdown-menu/DropdownMenu";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./Dialog";

describe("Overlays & menus", () => {
  it("Dialog opens with a title and closes with the ✕ button", async () => {
    render(
      <Dialog>
        <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
        <DialogContent><DialogTitle>Close shift</DialogTitle><DialogDescription>Count the cash.</DialogDescription></DialogContent>
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    const dialog = screen.getByRole("dialog", { name: "Close shift" });
    expect(dialog.className).toContain("shadow-xl");
    expect(await axe(dialog)).toHaveNoViolations();
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("AlertDialog uses a destructive action", async () => {
    const onDelete = vi.fn();
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild><Button>Delete</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete?</AlertDialogTitle><AlertDialogDescription>Permanent.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction variant="destructive" onClick={onDelete}>Delete it</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    const action = screen.getByRole("button", { name: "Delete it" });
    expect(action.className).toContain("bg-destructive");
    await userEvent.click(action);
    expect(onDelete).toHaveBeenCalled();
  });

  it("DropdownMenu shows items with icons and runs actions", async () => {
    const onVoid = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem icon={<Icon name="printer" />} shortcut="⌘P">Print</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onSelect={onVoid}>Void order</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Actions" }));
    expect(screen.getByRole("menuitem", { name: /Print/ })).toHaveTextContent("⌘P");
    await userEvent.click(screen.getByRole("menuitem", { name: "Void order" }));
    expect(onVoid).toHaveBeenCalled();
  });

  it("Command filters as you type", async () => {
    render(
      <Command>
        <CommandInput placeholder="Search" />
        <CommandList><CommandGroup heading="Go"><CommandItem>Dashboard</CommandItem><CommandItem>Inventory</CommandItem></CommandGroup></CommandList>
      </Command>,
    );
    await userEvent.type(screen.getByPlaceholderText("Search"), "inv");
    expect(screen.queryByText("Dashboard")).toBeNull();
    expect(screen.getByText("Inventory")).toBeInTheDocument();
  });
});
