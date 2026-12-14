import { Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import AsarBridgePanel from '../components/proxy/AsarBridgePanel';
import { isTauri } from '../utils/env';

export default function AsarBridge() {
    const { t } = useTranslation();

    return (
        <div className="h-full w-full overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="max-w-7xl mx-auto w-full p-5 pb-10 flex flex-col gap-4"
            >
                <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                        <Zap className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-gray-900 dark:text-base-content">
                            {t('proxy.asar.title', { defaultValue: 'ASAR Zero-Reload Bridge' })}
                        </h1>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {t('proxy.asar.subtitle', {
                                defaultValue:
                                    'Dedicated 127.0.0.1:8989 bridge for live Antigravity IDE zero-reload account & model routing',
                            })}
                        </p>
                    </div>
                </div>

                {isTauri() ? (
                    <div className="bg-white dark:bg-base-100 rounded-2xl border border-gray-100 dark:border-base-200 shadow-sm p-5">
                        <AsarBridgePanel />
                    </div>
                ) : (
                    <div className="bg-white dark:bg-base-100 rounded-2xl border border-gray-100 dark:border-base-200 shadow-sm p-8 text-center text-sm text-gray-500 dark:text-gray-400">
                        {t('common.tauri_api_not_loaded')}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
