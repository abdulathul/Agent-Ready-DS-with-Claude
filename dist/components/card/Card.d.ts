import { ComponentProps } from 'react';
/**
 * Container that groups related content and actions (Figma: Molecules/Card):
 * card fill, border, radius xl, Shadow/sm, 24px padding, 24px between sections.
 * Use for dashboard panels, settings sections, list items with actions.
 *
 * Figma → code: `Title` → CardTitle · `Description` → CardDescription · `Show footer` → CardFooter.
 *
 * @example
 * <Card>
 *   <CardHeader><CardTitle>Card title</CardTitle><CardDescription>Card description goes here.</CardDescription></CardHeader>
 *   <CardContent>…</CardContent>
 *   <CardFooter><Button variant="outline">Cancel</Button><Button>Save</Button></CardFooter>
 * </Card>
 */
export declare function Card({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function CardHeader({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function CardTitle({ className, ...props }: ComponentProps<"h3">): import('react').JSX.Element;
export declare function CardDescription({ className, ...props }: ComponentProps<"p">): import('react').JSX.Element;
export declare function CardContent({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
export declare function CardFooter({ className, ...props }: ComponentProps<"div">): import('react').JSX.Element;
