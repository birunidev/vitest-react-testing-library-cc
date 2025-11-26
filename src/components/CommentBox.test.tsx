import { render, screen } from '@testing-library/react'
import CommentBox from './CommentBox'
import userEvent from '@testing-library/user-event'

describe("CommentBox Component Rendering", () => {
    it("should render the textarea", () => {
        const mockAddComponentFn = vi.fn()
        render(<CommentBox onAddComment={mockAddComponentFn} />)
        const textarea = screen.getByTestId('comment-input')
        expect(textarea).toBeInTheDocument()
        expect(textarea).toBeVisible()
    })

    it('should render the submit button', () => {
        const mockAddComponentFn = vi.fn();
        render(<CommentBox onAddComment={mockAddComponentFn} />)
        const btnSubmit = screen.getByTestId('btn-comment-form')
        expect(btnSubmit).toBeInTheDocument()
        expect(btnSubmit).toBeVisible()
    })
})

describe('CommentBox User Input', () => {
    it('updates textarea value when user typing', async () => {
        const user = userEvent.setup()
        const mockAddComponentFn = vi.fn();
        render(<CommentBox onAddComment={mockAddComponentFn} />)
        const textarea = screen.getByTestId('comment-input') as HTMLTextAreaElement
        await user.type(textarea, 'I am typing in unit test')
        expect(textarea.value).toBe("I am typing in unit test")
    })


})

describe("CommentBox Form Submission", () => {
    it('should call onAddComment with trimmed text when form is submitted', async () => {
        const user = userEvent.setup()
        const mockAddComponentFn = vi.fn();
        render(<CommentBox onAddComment={mockAddComponentFn} />)
        const textarea = screen.getByTestId('comment-input') as HTMLTextAreaElement
        const btnSubmit = screen.getByTestId('btn-comment-form') as HTMLButtonElement

        await user.type(textarea, "  Testing space in comment   ")
        await user.click(btnSubmit)

        expect(mockAddComponentFn).toBeCalledTimes(1)
        expect(mockAddComponentFn).toHaveBeenCalledWith("Testing space in comment")
    })

    it('should clear textarea after successful submission', async () => {
        const user = userEvent.setup()
        const mockAddComponentFn = vi.fn();
        render(<CommentBox onAddComment={mockAddComponentFn} />)
        const textarea = screen.getByTestId('comment-input') as HTMLTextAreaElement
        const btnSubmit = screen.getByTestId('btn-comment-form') as HTMLButtonElement

        await user.type(textarea, "  Testing space in comment   ")
        await user.click(btnSubmit)

        expect(textarea.value, "")
    })

    it('should not call onAddComment when textarea value is empty', async () => {
        const user = userEvent.setup()
        const mockAddComponentFn = vi.fn();
        render(<CommentBox onAddComment={mockAddComponentFn} />)

        const btnSubmit = screen.getByTestId('btn-comment-form') as HTMLButtonElement

        await user.click(btnSubmit)
        expect(mockAddComponentFn).toBeCalledTimes(0)
    })
})