<script lang="ts">
    import { useTheme } from '#state/theme.svelte.ts';

    let {
        width = '7rem',
        show,
    }: {
        width?: string;
        show?: 'light' | 'dark';
    } = $props();

    let theme = useTheme();
</script>

<div style:width style:height={width}>
    {#if show === 'dark' || (show === undefined && theme.isDark())}
        <img
            src="/auth/v1/brand/themis/themis-mark-dark.svg"
            alt="Themis Logo"
            width="100%"
            height="100%"
        />
    {:else}
        <img
            src="/auth/v1/brand/themis/themis-mark-light.svg"
            alt="Themis Logo"
            width="100%"
            height="100%"
        />
    {/if}
</div>
