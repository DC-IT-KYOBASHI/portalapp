import { useState } from 'react'
import { useApi } from '../../hooks/useApi'
import type { FeedbackApiResponse } from '../../types'
import BackToHomeButton from '../../components/BackToHomeButton'
import { AppIcon } from '../../components/AppIcon'

export default function FeedbackForm() {
  const [type, setType] = useState<'bug' | 'feature'>('bug')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const { error: apiError, isLoading: isSubmitting, execute } = useApi<FeedbackApiResponse | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus('idle')

    const result = await execute('?api=true&module=Feedback', {
      method: 'POST',
      body: JSON.stringify({ type, title, description }),
    })

    if (result?.success) {
      setSubmitStatus('success')
      setTitle('')
      setDescription('')
    } else {
      setSubmitStatus('error')
    }
  }

  return (
    <div className="w-full animation-fade-in flex flex-col max-w-3xl mx-auto">
      <div className="mb-8">
        <BackToHomeButton />
        <h2 className="text-3xl font-black tracking-tight flex items-center gap-2.5">
          <AppIcon name="feedback" className="w-8 h-8 text-teal-600 dark:text-teal-400" />
          <span>不具合報告・ご要望</span>
        </h2>
        <p className="text-base text-body mt-2 leading-relaxed">
          システム情報部へのアプリに関する不具合の報告や、新しい機能の要望などをお送りください。
          <br />
          頂いた内容はメンバーが確認し、今後の開発・改善の参考にさせていただきます。
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 md:p-8">
        {submitStatus === 'success' ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="p-4 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-4">
              <AppIcon name="check-circle" className="w-12 h-12" />
            </div>
            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
              送信完了しました！
            </h3>
            <p className="opacity-80">
              貴重なご意見ありがとうございます。
              <br />
              システム情報部にて確認させていただきます。
            </p>
            <button
              onClick={() => setSubmitStatus('idle')}
              className="mt-8 px-6 py-2 bg-slate-200 dark:bg-slate-700 rounded-xl font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              もう一度送る
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-600 dark:text-red-400 font-bold text-sm flex items-center gap-2">
                <AppIcon name="alert-triangle" className="w-4 h-4" />
                <span>{apiError}</span>
              </div>
            )}

            <div>
              <label className="block text-base font-bold mb-2 text-body">
                送信の種類 <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-4">
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3.5 text-base border rounded-xl cursor-pointer transition-all ${type === 'bug' ? 'bg-red-500/10 border-red-500 text-red-700 dark:text-red-300 font-bold' : 'border-slate-300 dark:border-slate-600 text-muted hover:text-body'}`}
                >
                  <input
                    type="radio"
                    name="type"
                    value="bug"
                    checked={type === 'bug'}
                    onChange={() => setType('bug')}
                    className="hidden"
                  />
                  <span className="inline-flex items-center gap-2">
                    <AppIcon name="bug" className="w-5 h-5" />
                    <span>不具合の報告</span>
                  </span>
                </label>
                <label
                  className={`flex-1 flex items-center justify-center gap-2 p-3.5 text-base border rounded-xl cursor-pointer transition-all ${type === 'feature' ? 'bg-blue-500/10 border-blue-500 text-blue-700 dark:text-blue-300 font-bold' : 'border-slate-300 dark:border-slate-600 text-muted hover:text-body'}`}
                >
                  <input
                    type="radio"
                    name="type"
                    value="feature"
                    checked={type === 'feature'}
                    onChange={() => setType('feature')}
                    className="hidden"
                  />
                  <span className="inline-flex items-center gap-2">
                    <AppIcon name="lightbulb" className="w-5 h-5" />
                    <span>機能のご要望</span>
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-base font-bold mb-2 text-body">
                タイトル <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  type === 'bug'
                    ? '例: タイマーが動かなくなった'
                    : '例: ダークモードの色をもっと暗くしてほしい'
                }
                className="w-full p-3.5 text-base rounded-xl bg-white/70 dark:bg-black/25 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-500 dark:placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block text-base font-bold mb-2 text-body">
                詳細な内容 <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder={
                  type === 'bug'
                    ? '発生した画面や、どのような操作をしたか詳しく教えてください。'
                    : 'どのような機能が欲しいか、なぜ欲しいのか教えてください。'
                }
                className="w-full p-3.5 text-base rounded-xl bg-white/70 dark:bg-black/25 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-y placeholder:text-slate-500 dark:placeholder:text-slate-400"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !title.trim() || !description.trim()}
              className={`mt-4 py-4 rounded-xl font-bold text-white text-lg transition-all shadow-md ${isSubmitting || !title.trim() || !description.trim() ? 'bg-slate-400 cursor-not-allowed opacity-70' : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg hover:-translate-y-1'}`}
            >
              {isSubmitting ? '送信中...' : 'システム情報部へ送信する'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
