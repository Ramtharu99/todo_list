import * as AlertDialogPrimitive from '@rn-primitives/alert-dialog';
import * as React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

// ─── Root ────────────────────────────────────────────────────────────────────
const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;

// ─── Overlay ─────────────────────────────────────────────────────────────────
const AlertDialogOverlay = React.forwardRef<
    AlertDialogPrimitive.OverlayRef,
    AlertDialogPrimitive.OverlayProps
>(({ ...props }, ref) => (
    <AlertDialogPrimitive.Overlay ref={ref} {...props}>
        <Animated.View
            entering={FadeIn.duration(150)}
            exiting={FadeOut.duration(150)}
            style={styles.overlay}
        />
    </AlertDialogPrimitive.Overlay>
));
AlertDialogOverlay.displayName = 'AlertDialogOverlay';

// ─── Content ─────────────────────────────────────────────────────────────────
const AlertDialogContent = React.forwardRef<
    AlertDialogPrimitive.ContentRef,
    AlertDialogPrimitive.ContentProps
>(({ children, ...props }, ref) => (
    <AlertDialogPortal>
        <AlertDialogOverlay />
        <AlertDialogPrimitive.Content ref={ref} style={styles.contentWrapper} {...props}>
            <Animated.View
                entering={FadeIn.duration(200)}
                exiting={FadeOut.duration(150)}
                style={styles.content}
            >
                {children}
            </Animated.View>
        </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
));
AlertDialogContent.displayName = 'AlertDialogContent';

// ─── Header ──────────────────────────────────────────────────────────────────
function AlertDialogHeader({ children }: { children: React.ReactNode }) {
    return <View style={styles.header}>{children}</View>;
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function AlertDialogFooter({ children }: { children: React.ReactNode }) {
    return <View style={styles.footer}>{children}</View>;
}

// ─── Title ───────────────────────────────────────────────────────────────────
const AlertDialogTitle = React.forwardRef<
    AlertDialogPrimitive.TitleRef,
    AlertDialogPrimitive.TitleProps
>(({ children, ...props }, ref) => (
    <AlertDialogPrimitive.Title ref={ref} {...props}>
        <Text style={styles.title}>{children}</Text>
    </AlertDialogPrimitive.Title>
));
AlertDialogTitle.displayName = 'AlertDialogTitle';

// ─── Description ─────────────────────────────────────────────────────────────
const AlertDialogDescription = React.forwardRef<
    AlertDialogPrimitive.DescriptionRef,
    AlertDialogPrimitive.DescriptionProps
>(({ children, ...props }, ref) => (
    <AlertDialogPrimitive.Description ref={ref} {...props}>
        <Text style={styles.description}>{children}</Text>
    </AlertDialogPrimitive.Description>
));
AlertDialogDescription.displayName = 'AlertDialogDescription';

// ─── Action (destructive confirm) ────────────────────────────────────────────
const AlertDialogAction = React.forwardRef<
    AlertDialogPrimitive.ActionRef,
    AlertDialogPrimitive.ActionProps & { label?: string }
>(({ onPress, label = 'Delete', ...props }, ref) => (
    <AlertDialogPrimitive.Action ref={ref} onPress={onPress} {...props}>
        <Pressable
            onPress={onPress as any}
            style={({ pressed }) => [styles.actionBtn, pressed && styles.btnPressed]}
        >
            <Text style={styles.actionBtnText}>{label}</Text>
        </Pressable>
    </AlertDialogPrimitive.Action>
));
AlertDialogAction.displayName = 'AlertDialogAction';

// ─── Cancel ──────────────────────────────────────────────────────────────────
const AlertDialogCancel = React.forwardRef<
    AlertDialogPrimitive.CancelRef,
    AlertDialogPrimitive.CancelProps & { label?: string }
>(({ onPress, label = 'Cancel', ...props }, ref) => (
    <AlertDialogPrimitive.Cancel ref={ref} onPress={onPress} {...props}>
        <Pressable
            onPress={onPress as any}
            style={({ pressed }) => [styles.cancelBtn, pressed && styles.btnPressed]}
        >
            <Text style={styles.cancelBtnText}>{label}</Text>
        </Pressable>
    </AlertDialogPrimitive.Cancel>
));
AlertDialogCancel.displayName = 'AlertDialogCancel';

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    contentWrapper: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    content: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 380,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowOffset: { width: 0, height: 8 },
        shadowRadius: 24,
        elevation: 10,
    },
    header: { marginBottom: 8 },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    description: {
        fontSize: 14,
        color: '#6b7280',
        lineHeight: 20,
    },
    actionBtn: {
        backgroundColor: '#ef4444',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        minWidth: 80,
        alignItems: 'center',
    },
    actionBtnText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 14,
    },
    cancelBtn: {
        backgroundColor: '#f3f4f6',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        minWidth: 80,
        alignItems: 'center',
    },
    cancelBtnText: {
        color: '#374151',
        fontWeight: '600',
        fontSize: 14,
    },
    btnPressed: { opacity: 0.75 },
});

export {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
