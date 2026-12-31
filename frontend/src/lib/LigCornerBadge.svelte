<script lang="ts">
    import { useTheme } from '#state/theme.svelte.ts';

    let {
        compact = false,
        stacked = false,
    }: {
        compact?: boolean;
        stacked?: boolean;
    } = $props();

    const ligArtworkEnabled = import.meta.env.VITE_LIG_ARTWORK === 'true';
    let theme = useTheme();
    let imgFailed = $state(false);
    let logoSrc = $derived(
        theme.isDark()
            ? '/auth/v1/brand/lig/private/logo_long.svg'
            : '/auth/v1/brand/lig/private/logo_n.png',
    );
</script>

<div class="lig-corner" class:compact class:stacked aria-label="LIG Defense & Aerospace">
    {#if ligArtworkEnabled && !imgFailed}
        <img
            class="lig-mark"
            src={logoSrc}
            alt="LIG Defense & Aerospace"
            height="14"
            onerror={() => (imgFailed = true)}
        />
        {#if !compact}
            {#if !stacked}<span class="sep" aria-hidden="true">·</span>{/if}
            <span class="powered">Powered by Rauthy</span>
        {/if}
    {:else if compact}
        <span class="org">LIG</span>
    {:else}
        <span class="org">LIG Defense &amp; Aerospace</span>
        {#if !stacked}<span class="sep" aria-hidden="true">·</span>{/if}
        <span class="powered">Powered by Rauthy</span>
    {/if}
</div>

<style>
    .lig-corner {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 0.375rem;
        color: var(--ui-muted, hsl(var(--text)));
        font-size: 0.6875rem;
        line-height: 1rem;
        letter-spacing: 0.01em;
        opacity: 0.78;
    }

    .lig-corner.compact {
        gap: 0;
        font-size: 0.625rem;
    }

    .lig-corner.stacked {
        flex-direction: column;
        gap: 0.25rem;
    }

    .lig-mark {
        display: block;
        height: 13px;
        width: auto;
        max-width: 112px;
        object-fit: contain;
    }

    .lig-corner.compact .lig-mark {
        height: 10px;
        max-width: 58px;
    }

    .org {
        font-weight: 600;
        letter-spacing: 0.02em;
    }

    .sep {
        opacity: 0.55;
    }

    .powered {
        font-weight: 400;
        opacity: 0.85;
    }
</style>
